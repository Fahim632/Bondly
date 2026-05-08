import {
  Box,
  Card,
  IconButton,
  InputAdornment,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import React, { useEffect, useState } from "react";
import { MdGroups, MdRefresh, MdSearch } from "react-icons/md";
import { getRandomUsers } from "../api/users";
import Loading from "./Loading";
import HorizontalStack from "./util/HorizontalStack";
import UserEntry from "./UserEntry";

const FindUsers = () => {
  const [loading, setLoading] = useState(true);
  const [users, setUsers] = useState(null);

  const fetchUsers = async () => {
    setLoading(true);
    const data = await getRandomUsers({ size: 5 });
    setLoading(false);
    setUsers(data);
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const handleClick = () => {
    fetchUsers();
  };

  const suggestedUsers = Array.isArray(users) ? users : users?.data || [];

  return (
    <Card
      sx={{
        borderRadius: 3,
        p: 2,
        background:
          "linear-gradient(135deg, rgba(46, 125, 50, 0.07), rgba(15, 23, 42, 0.02))",
      }}
    >
      <Stack spacing={2}>
        <HorizontalStack justifyContent="space-between">
          <HorizontalStack spacing={1.25}>
            <Box
              sx={{
                width: 38,
                height: 38,
                borderRadius: "50%",
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                color: "success.main",
                backgroundColor: "background.paper",
                border: "1px solid",
                borderColor: "divider",
                boxShadow: "0 8px 22px rgba(46, 125, 50, 0.12)",
                fontSize: 22,
              }}
            >
              <MdGroups />
            </Box>
            <Box>
              <Typography sx={{ fontWeight: 800, lineHeight: 1.1 }}>
                Discover People
              </Typography>
              <Typography variant="caption" color="text.secondary">
                Find voices worth following
              </Typography>
            </Box>
          </HorizontalStack>
          <IconButton
            sx={{
              width: 36,
              height: 36,
              borderRadius: "50%",
              color: "text.secondary",
              backgroundColor: "background.paper",
              border: "1px solid",
              borderColor: "divider",
              "&:hover": {
                color: "success.main",
                backgroundColor: "rgba(46, 125, 50, 0.08)",
                borderColor: "success.light",
              },
            }}
            disabled={loading}
            onClick={handleClick}
          >
            <MdRefresh />
          </IconButton>
        </HorizontalStack>

        <TextField
          size="small"
          placeholder="Search by name or username"
          fullWidth
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <MdSearch />
              </InputAdornment>
            ),
          }}
          sx={{
            "& .MuiOutlinedInput-root": {
              borderRadius: 999,
              backgroundColor: "background.paper",
              fontWeight: 600,
              fontSize: 13,
              "& fieldset": {
                borderColor: "divider",
              },
              "&:hover fieldset": {
                borderColor: "success.light",
              },
              "&.Mui-focused fieldset": {
                borderColor: "success.main",
                borderWidth: 1,
              },
            },
            "& .MuiInputBase-input": {
              fontSize: 13,
              py: 1,
            },
            "& .MuiInputBase-input::placeholder": {
              fontSize: 12,
              opacity: 0.72,
            },
            "& .MuiInputAdornment-root": {
              mr: 0.5,
            },
          }}
        />

        {loading ? (
          <Loading />
        ) : (
          <Stack spacing={1.25}>
            <Typography
              variant="caption"
              color="text.secondary"
              sx={{ fontWeight: 800, textTransform: "uppercase" }}
            >
              Suggested people
            </Typography>
            {suggestedUsers.map((user, index) => (
              <UserEntry
                username={user.username}
                key={`${user._id || user.username}-${index}`}
              />
            ))}
          </Stack>
        )}
      </Stack>
    </Card>
  );
};

export default FindUsers;
