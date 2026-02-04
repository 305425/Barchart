import { Box } from "@mui/material";

const Bar = ({ height, isActive }) => (
  <Box
    sx={{
      height: `${height}px`,
      width: 40,
      backgroundColor: isActive ? "orange" : "#10b981",
      transition: "background-color 0.3s ease",
      borderRadius: "4px 4px 0 0",
    }}
    data-testid="bar-element"
  />
);

export default Bar;
