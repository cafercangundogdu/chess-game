import React, { useContext } from "react";
import { Grid, Typography, Container, Box, Divider } from "@mui/material";
import { Game } from "./game";
import { GameRoomList } from "./gameroomlist";

export function CreateGame() {
  return (
    <Container component="main" maxWidth="md">
      <Grid container spacing={3}>
        <Grid item xs={12}>
          <Box
            sx={{
              marginTop: 8,
              marginBottom: 4,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
            }}
          >
            <Typography variant="h4">Game room list</Typography>
          </Box>
          <Divider variant="middle" />
        </Grid>
        <Grid item xs={12}>
          <GameRoomList />
        </Grid>
        {/*<Game />*/}
      </Grid>
    </Container>
  );
}
