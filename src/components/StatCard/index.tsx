import { Card, CardContent, Stack, Box, Typography } from "@mui/material";

const StatCard = ({
  title,
  value,
  icon,
  color
}: {
  title: string;
  value: string;
  icon: React.ReactNode;
  color: string;
}) => {
    return (
        <Card variant="outlined" sx={{ height: '100%' }}>
            <CardContent>
                <Stack
                    direction="row"
                    alignItems="center"
                    justifyContent="space-between"
                    spacing={2}
                >
                    <Box>
                    <Typography variant="subtitle2" color="text.secondary" gutterBottom>
                        {title}
                    </Typography>

                    <Typography variant="h4" fontWeight="bold">
                        {value}
                    </Typography>
                    </Box>

                    <Box
                    sx={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        width: 48,
                        height: 48,
                        borderRadius: 2,
                        color,
                        bgcolor: `${color}18`
                    }}
                    >
                    {icon}
                    </Box>
                </Stack>
            </CardContent>
        </Card>
    )
}
export default StatCard;
