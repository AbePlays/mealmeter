import { Box, Button, Heading, HStack, Text, VStack } from "@chakra-ui/react";
import { LuPlus } from "react-icons/lu";


export function meta() {
  return [
    { title: "MealMeter" },
    { name: "description", content: "Welcome to MealMeter!" },
  ];
}

export default function Home() {
  return <Box padding="5">
    <HStack justifyContent="space-between" alignItems="start">
      <VStack alignItems="left">
        <Heading as="h1">Welcome to MealMeter!</Heading>
        <Text >Start tracking your meals and calories today!</Text>
      </VStack>
      <Button>
        <LuPlus />
        Add Meal</Button>
    </HStack>
  </Box>;
}
