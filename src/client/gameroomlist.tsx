import React from "react";
import {
  Button,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
} from "@mui/material";

export function GameRoomList() {
  const rooms = [{ name: "room1", players: ["player1", "player2"] }];
  return (
    <List>
      {rooms.map((room, i) => (
        <ListItem
          key={i}
          disablePadding
          secondaryAction={<Button>Join Game</Button>}
        >
          <ListItemButton>
            <ListItemText primary={`${room.name}`} />
          </ListItemButton>
        </ListItem>
      ))}
    </List>
  );
}
