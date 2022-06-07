import { Grid, Button, Typography, TextField } from "@mui/material";
import React, { useState, useContext } from "react";
import { SocketContext, useLogin } from "./socket";

export const GameLogin = () => {
  const [username, setUsername] = useState<string>("umut");
  const login = useLogin();
  const createGame = () => {
    login(username);
  };
  return (
    <>
      <Grid container spacing={3} width="33%" height="50%" sx={{ m: "auto" }}>
        <Grid item xs={12}>
          <Typography variant="h4">Welcome to lobi!</Typography>
        </Grid>
        <Grid item xs={12}>
          <TextField
            label="Username"
            required
            fullWidth
            value={username}
            onChange={(event) => {
              setUsername(event.target.value);
            }}
          />
        </Grid>
        <Grid item xs={12}>
          <Button
            fullWidth
            onClick={async () => {
              await createGame();
            }}
          >
            Login
          </Button>
        </Grid>
      </Grid>
    </>
  );
};
