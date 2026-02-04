import React, { useState } from "react";
import { Stack, Button, Box } from "@mui/material";
import Bar from "../atoms/Bar";

const InteractiveChart = ({ count }) => {
  const [activeIndex, setActiveIndex] = useState(null);

  // Generate random heights for demo purposes
  const heights = Array.from(
    { length: count },
    () => Math.floor(Math.random() * 150) + 50,
  );

  return (
    <Box sx={{ textAlign: "center", p: 2 }}>
      <Stack
        direction="row"
        spacing={2}
        alignItems="flex-end"
        justifyContent="center"
        sx={{ mb: 4, height: 200 }}
      >
        {heights.map((h, i) => (
          <Bar key={i} height={h} isActive={activeIndex === i} />
        ))}
      </Stack>

      <Stack
        direction="row"
        spacing={1}
        justifyContent="center"
        flexWrap="wrap"
      >
        {heights.map((_, i) => (
          <Button
            key={i}
            variant="contained"
            color={activeIndex === i ? "warning" : "inherit"}
            onClick={() => setActiveIndex(i)}
          >
            Bar {i + 1}
          </Button>
        ))}
      </Stack>
    </Box>
  );
};

export default InteractiveChart;
