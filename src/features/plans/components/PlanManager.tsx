"use client";

import { useState } from "react";
import {
  Alert,
  Button,
  CircularProgress,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  FormControlLabel,
  Paper,
  Stack,
  Switch,
  TextField,
  Typography,
} from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import DeleteOutlinedIcon from "@mui/icons-material/DeleteOutlined";
import EditOutlinedIcon from "@mui/icons-material/EditOutlined";
import { getErrorMessage } from "@/utils/apiError";
import { useCreatePlanMutation, useDeletePlanMutation, useGetAdminPlansQuery, useUpdatePlanMutation } from "../api/plansApi";
import type { SubscriptionPlan, SubscriptionPlanInput } from "../types";

const emptyPlan: SubscriptionPlanInput = {
  name: "",
  description: "",
  price: 0,
  durationDays: 30,
  listingLimit: 1,
  isActive: true,
};

export function PlanManager() {
  const { data, isLoading, isError, refetch } = useGetAdminPlansQuery();
  const [createPlan, createState] = useCreatePlanMutation();
  const [updatePlan, updateState] = useUpdatePlanMutation();
  const [deletePlan, deleteState] = useDeletePlanMutation();
  const [editing, setEditing] = useState<SubscriptionPlan | null>(null);
  const [deleting, setDeleting] = useState<SubscriptionPlan | null>(null);
  const [draft, setDraft] = useState<SubscriptionPlanInput>(emptyPlan);
  const [formOpen, setFormOpen] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [deleteError, setDeleteError] = useState<string | null>(null);
  const saving = createState.isLoading || updateState.isLoading;

  const openNew = () => {
    setEditing(null);
    setDraft({ ...emptyPlan });
    setFormError(null);
    setFormOpen(true);
  };

  const openEdit = (plan: SubscriptionPlan) => {
    setEditing(plan);
    setDraft({
      name: plan.name,
      description: plan.description,
      price: plan.price,
      durationDays: plan.durationDays,
      listingLimit: plan.listingLimit,
      isActive: plan.isActive,
    });
    setFormError(null);
    setFormOpen(true);
  };

  const closeForm = () => {
    setFormOpen(false);
    setEditing(null);
    setDraft({ ...emptyPlan });
  };

  const save = async () => {
    setFormError(null);
    try {
      if (editing) await updatePlan({ id: editing.id, input: draft }).unwrap();
      else await createPlan(draft).unwrap();
      closeForm();
    } catch (error) {
      setFormError(getErrorMessage(error));
    }
  };

  const remove = async () => {
    if (!deleting) return;
    setDeleteError(null);
    try {
      await deletePlan(deleting.id).unwrap();
      setDeleting(null);
    } catch (error) {
      setDeleteError(getErrorMessage(error));
    }
  };

  return (
    <Stack spacing={2}>
      <Stack direction="row" sx={{ alignItems: "center", justifyContent: "space-between" }}>
        <Typography variant="h5" component="h2">Subscription plans</Typography>
        <Button variant="contained" startIcon={<AddIcon />} onClick={openNew}>Add plan</Button>
      </Stack>

      {isError && <Alert severity="error" action={<Button color="inherit" size="small" onClick={refetch}>Retry</Button>}>Plans couldn&apos;t be loaded.</Alert>}
      {isLoading ? (
        <CircularProgress />
      ) : !data?.length ? (
        <Alert severity="info">No plans have been added yet.</Alert>
      ) : (
        data.map((plan) => (
          <Paper key={plan.id} variant="outlined" sx={{ p: 2 }}>
            <Stack direction={{ xs: "column", sm: "row" }} spacing={2} sx={{ justifyContent: "space-between", alignItems: { sm: "center" } }}>
              <Stack spacing={0.5}>
                <Typography variant="h6">{plan.name} {!plan.isActive && "(inactive)"}</Typography>
                <Typography color="text.secondary">{plan.description}</Typography>
                <Typography>₹{plan.price} · {plan.durationDays} days · {plan.listingLimit} listings</Typography>
              </Stack>
              <Stack direction="row">
                <Button startIcon={<EditOutlinedIcon />} onClick={() => openEdit(plan)}>Edit</Button>
                <Button color="error" startIcon={<DeleteOutlinedIcon />} onClick={() => { setDeleting(plan); setDeleteError(null); }}>Delete</Button>
              </Stack>
            </Stack>
          </Paper>
        ))
      )}

      <Dialog open={formOpen} onClose={() => !saving && closeForm()} fullWidth maxWidth="sm">
        <DialogTitle>{editing ? "Edit plan" : "Add plan"}</DialogTitle>
        <DialogContent>
          <Stack spacing={2} sx={{ pt: 1 }}>
            {formError && <Alert severity="error">{formError}</Alert>}
            <TextField label="Name" value={draft.name} onChange={(event) => setDraft({ ...draft, name: event.target.value })} required />
            <TextField label="Description" value={draft.description} onChange={(event) => setDraft({ ...draft, description: event.target.value })} multiline minRows={2} required />
            <TextField label="Price (₹)" type="number" value={draft.price} onChange={(event) => setDraft({ ...draft, price: Number(event.target.value) })} slotProps={{ htmlInput: { min: 0 } }} required />
            <TextField label="Duration (days)" type="number" value={draft.durationDays} onChange={(event) => setDraft({ ...draft, durationDays: Number(event.target.value) })} slotProps={{ htmlInput: { min: 1, step: 1 } }} required />
            <TextField label="Listing limit" type="number" value={draft.listingLimit} onChange={(event) => setDraft({ ...draft, listingLimit: Number(event.target.value) })} slotProps={{ htmlInput: { min: 1, step: 1 } }} required />
            <FormControlLabel control={<Switch checked={draft.isActive} onChange={(event) => setDraft({ ...draft, isActive: event.target.checked })} />} label="Available on public plans page" />
          </Stack>
        </DialogContent>
        <DialogActions>
          <Button color="inherit" disabled={saving} onClick={closeForm}>Cancel</Button>
          <Button variant="contained" disabled={saving || !draft.name.trim() || !draft.description.trim() || draft.durationDays < 1 || draft.listingLimit < 1 || draft.price < 0} onClick={save}>
            {saving ? "Saving…" : "Save plan"}
          </Button>
        </DialogActions>
      </Dialog>

      <Dialog open={Boolean(deleting)} onClose={() => !deleteState.isLoading && setDeleting(null)}>
        <DialogTitle>Delete plan?</DialogTitle>
        <DialogContent>
          {deleteError && <Alert severity="error" sx={{ mb: 2 }}>{deleteError}</Alert>}
          <Typography>This permanently deletes “{deleting?.name}”.</Typography>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setDeleting(null)} disabled={deleteState.isLoading}>Cancel</Button>
          <Button color="error" onClick={remove} disabled={deleteState.isLoading}>
            {deleteState.isLoading ? "Deleting…" : "Delete"}
          </Button>
        </DialogActions>
      </Dialog>
    </Stack>
  );
}
