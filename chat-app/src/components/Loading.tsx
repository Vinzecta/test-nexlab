import {Skeleton, Stack} from "@mui/material";

export default function Loading() {
    return (
        <Stack spacing={1} direction="row" width="95%" alignItems="center" padding="15px 10px">
            <Skeleton variant="circular" width={40} height={40} />
            <Stack direction="column" flex={1} spacing={0.5}>
                <Skeleton variant="text" width="20%" />
                <Skeleton variant="text" width="95%" />
            </Stack>
        </Stack> 
    );
}