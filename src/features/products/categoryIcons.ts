import type { SvgIconComponent } from "@mui/icons-material";
import DevicesOutlinedIcon from "@mui/icons-material/DevicesOutlined";
import DirectionsCarOutlinedIcon from "@mui/icons-material/DirectionsCarOutlined";
import ChairOutlinedIcon from "@mui/icons-material/ChairOutlined";
import CameraAltOutlinedIcon from "@mui/icons-material/CameraAltOutlined";
import ConstructionOutlinedIcon from "@mui/icons-material/ConstructionOutlined";
import CheckroomOutlinedIcon from "@mui/icons-material/CheckroomOutlined";
import SportsSoccerOutlinedIcon from "@mui/icons-material/SportsSoccerOutlined";
import CelebrationOutlinedIcon from "@mui/icons-material/CelebrationOutlined";
import type { CategoryIconKey } from "./types";

export const categoryIcons: Record<CategoryIconKey, SvgIconComponent> = {
  electronics: DevicesOutlinedIcon,
  vehicles: DirectionsCarOutlinedIcon,
  furniture: ChairOutlinedIcon,
  cameras: CameraAltOutlinedIcon,
  tools: ConstructionOutlinedIcon,
  fashion: CheckroomOutlinedIcon,
  sports: SportsSoccerOutlinedIcon,
  events: CelebrationOutlinedIcon,
};