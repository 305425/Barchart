import { useNavigate } from "react-router-dom";
import { Card, TextField, Button, Typography, Stack } from "@mui/material";
import { useChartStore } from "../store/store";

const ConfigPage = () => {
  const { barCount, setBarCount } = useChartStore();
  const navigate = useNavigate();

  return (
    <Card sx={{ p: 4, maxWidth: 400, mx: "auto", mt: 10, textAlign: "center" }}>
      <Typography variant="h6" gutterBottom>
        Configuration Page
      </Typography>
      <Stack spacing={3}>
        <TextField
          label="Enter number of graph bars"
          type="number"
          value={barCount}
          onChange={(e) => setBarCount(e.target.value)}
          fullWidth
        />
        <Button
          variant="contained"
          size="large"
          disabled={barCount <= 0}
          onClick={() => navigate("/display")}
        >
          View Graph
        </Button>
      </Stack>
    </Card>
  );
};
export default ConfigPage;
