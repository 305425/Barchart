import { Paper, Typography, Box, Button } from "@mui/material";
import { useNavigate } from "react-router-dom";
import { useChartStore } from "../store/store";
import InteractiveChart from "../organisim/InteractiveChart";

const DisplayPage = () => {
  const barCount = useChartStore((state) => state.barCount);
  const navigate = useNavigate();

  return (
    <Paper sx={{ p: 4, maxWidth: 600, mx: "auto", mt: 5 }}>
      <Typography variant="h5" textAlign="center" mb={3}>
        Graph Display Page
      </Typography>

      <Box sx={{ border: "1px solid #eee", borderRadius: 2, p: 2, mb: 3 }}>
        <Typography variant="subtitle2" color="textSecondary" align="center">
          Interactive Bar Chart
        </Typography>
        <InteractiveChart count={barCount} />
      </Box>

      <Button onClick={() => navigate("/")}>Back to Config</Button>
    </Paper>
  );
};
export default DisplayPage;
