"use client";

import { useState } from "react";
import {
  Alert,
  Button,
  CircularProgress,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
  Typography,
} from "@mui/material";
import PhoneOutlinedIcon from "@mui/icons-material/PhoneOutlined";
import type { ProductOwner } from "../../types";
import { useSession } from "@/features/auth/hooks/useSession";
import { useGetProductContactQuery } from "../../api/productsApi";

interface ContactOwnerButtonProps {
  productId: string;
  owner: ProductOwner;
  productTitle: string;
}

interface DialogBodyProps {
  loginHref: string;
  registerHref: string;
  onClose: () => void;
}

function LoginPrompt({ loginHref, registerHref, onClose }: DialogBodyProps) {
  return (
    <>
      <DialogContent>
        <DialogContentText>
          Owner contact details are shown to logged-in users only. Log in or create an account to continue.
        </DialogContentText>
      </DialogContent>
      <DialogActions>
        <Button color="inherit" onClick={onClose}>
          Cancel
        </Button>
        <Button href={registerHref} variant="outlined">
          Create account
        </Button>
        <Button href={loginHref} variant="contained">
          Log in
        </Button>
      </DialogActions>
    </>
  );
}

interface ContactDetailsProps extends DialogBodyProps {
  productId: string;
  productTitle: string;
}

// Mounted only while the dialog is open and the user is logged in, so the contact is never requested otherwise.
function ContactDetails({ productId, productTitle, loginHref, registerHref, onClose }: ContactDetailsProps) {
  const { data, isLoading, error, refetch } = useGetProductContactQuery(productId);
  const sessionExpired = Boolean(error && "status" in error && error.status === 401);

  if (sessionExpired) return <LoginPrompt loginHref={loginHref} registerHref={registerHref} onClose={onClose} />;

  return (
    <>
      <DialogContent>
        {isLoading && <CircularProgress size={28} aria-label="Loading contact details" />}
        {error && !sessionExpired && (
          <Alert severity="error" action={<Button color="inherit" size="small" onClick={refetch}>Retry</Button>}>
            We couldn&apos;t load the contact details.
          </Alert>
        )}
        {data && (
          <>
            <DialogContentText>
              Call the owner to agree on dates, price, pickup and return for “{productTitle}”.
            </DialogContentText>
            <Typography variant="h6" sx={{ mt: 2 }}>
              {data.phone}
            </Typography>
          </>
        )}
      </DialogContent>
      <DialogActions>
        <Button color="inherit" onClick={onClose}>
          Close
        </Button>
        {data && (
          <Button component="a" href={`tel:${data.phone.replace(/\s/g, "")}`} variant="contained">
            Call now
          </Button>
        )}
      </DialogActions>
    </>
  );
}

export function ContactOwnerButton({ productId, productTitle, owner }: ContactOwnerButtonProps) {
  const [open, setOpen] = useState(false);
  const { isAuthenticated, isLoading } = useSession();

  // "next" lets the login page return the user here. It must be a relative path, and the login page has to validate that.
  const next = encodeURIComponent(`/products/${productId}`);
  const loginHref = `/login?next=${next}`;
  const registerHref = `/register?next=${next}`;
  const close = () => setOpen(false);

  return (
    <>
      <Button
        variant="contained"
        size="large"
        fullWidth
        startIcon={<PhoneOutlinedIcon />}
        disabled={isLoading}
        onClick={() => setOpen(true)}
      >
        Contact owner
      </Button>
      <Dialog open={open} onClose={close} fullWidth maxWidth="xs" aria-labelledby="contact-owner-title">
        <DialogTitle id="contact-owner-title">
          {isAuthenticated ? `Contact ${owner.name}` : "Log in to contact the owner"}
        </DialogTitle>
        {isAuthenticated ? (
          <ContactDetails
            productId={productId}
            productTitle={productTitle}
            loginHref={loginHref}
            registerHref={registerHref}
            onClose={close}
          />
        ) : (
          <LoginPrompt loginHref={loginHref} registerHref={registerHref} onClose={close} />
        )}
      </Dialog>
    </>
  );
}