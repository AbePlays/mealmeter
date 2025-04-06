import {
  Accordion,
  Box,
  For,
  Heading,
  HStack,
  Text,
  VStack,
} from "@chakra-ui/react";
import type { mealsTable } from "~/db/schema";

import { toTitleCase } from "~/utils/to-title-case";
import type { FoodLog } from "./types";

type MealCardProps = {
  item: FoodLog[number];
  meals: (typeof mealsTable.$inferSelect)[];
};

function MealCard(props: MealCardProps) {
  const { item, meals } = props;

  return (
    <Accordion.Item value={item.type}>
      <Accordion.ItemTrigger>
        <Box flex="1">
          <Heading size="lg">{toTitleCase(item.type)}</Heading>
          <For each={item.logs}>
            {(food) => {
              const meal = meals.find((meal) => meal.id === food.mealId);
              if (!meal)
                throw new Error(`Meal not found for food log ${food.id}`);

              return (
                <Text color="gray.700" fontWeight="normal" key={food.id}>
                  {meal.name} &times; {food.servings}
                </Text>
              );
            }}
          </For>
        </Box>
        <Accordion.ItemIndicator />
      </Accordion.ItemTrigger>
      <Accordion.ItemContent>
        <VStack mt="2" color="gray.700">
          <HStack justify="space-between" w="full">
            <Text>Total Calories:</Text>
            <Text>
              {item.logs.reduce((acc, log) => {
                const meal = meals.find((meal) => meal.id === log.mealId);
                if (!meal)
                  throw new Error(`Meal not found for food log ${log.id}`);

                return acc + meal.calories * log.servings;
              }, 0)}{" "}
              kcal
            </Text>
          </HStack>

          <HStack justify="space-between" w="full">
            <Text>Total Carbs:</Text>
            <Text>
              {item.logs.reduce((acc, log) => {
                const meal = meals.find((meal) => meal.id === log.mealId);
                if (!meal)
                  throw new Error(`Meal not found for food log ${log.id}`);

                return acc + meal.carbohydrates * log.servings;
              }, 0)}{" "}
              g
            </Text>
          </HStack>

          <HStack justify="space-between" w="full">
            <Text>Total Protein:</Text>
            <Text>
              {item.logs.reduce((acc, log) => {
                const meal = meals.find((meal) => meal.id === log.mealId);
                if (!meal)
                  throw new Error(`Meal not found for food log ${log.id}`);

                return acc + meal.protein * log.servings;
              }, 0)}{" "}
              g
            </Text>
          </HStack>

          <HStack justify="space-between" w="full">
            <Text>Total Fat:</Text>
            <Text>
              {item.logs.reduce((acc, log) => {
                const meal = meals.find((meal) => meal.id === log.mealId);
                if (!meal)
                  throw new Error(`Meal not found for food log ${log.id}`);

                return acc + meal.fat * log.servings;
              }, 0)}{" "}
              g
            </Text>
          </HStack>
        </VStack>
      </Accordion.ItemContent>
    </Accordion.Item>
  );
}

export { MealCard };
export type { MealCardProps };
