import {
  Box,
  Button,
  CloseButton,
  Drawer,
  Field,
  HStack,
  Heading,
  Input,
  Portal,
  RadioGroup,
  Text,
  VStack,
} from '@chakra-ui/react';
import { LuPlus } from 'react-icons/lu';
import { Form } from 'react-router';

import { db } from '~/db';
import { mealsTable } from '~/db/schema';
import type { Route } from './+types/home';

export function meta() {
  return [
    { title: 'MealMeter' },
    { name: 'description', content: 'Welcome to MealMeter!' },
  ];
}

const mealTypes = [
  {
    label: 'Breakfast',
    value: 'breakfast',
  },
  {
    label: 'Lunch',
    value: 'lunch',
  },
  {
    label: 'Dinner',
    value: 'dinner',
  },
  {
    label: 'Snack',
    value: 'snack',
  },
];

export async function action({ request }: Route.ActionArgs) {
  const formData = await request.formData();

  const mealType = formData.get('meal-type');
  const mealName = formData.get('meal-name');
  const calories = formData.get('calories');
  const protein = formData.get('protein');
  const carbohydrates = formData.get('carbs');

  const meal: typeof mealsTable.$inferInsert = {
    calories: Number(calories),
    protein: Number(protein),
    carbohydrates: Number(carbohydrates),
    name: String(mealName),
  };

  await db.insert(mealsTable).values(meal);

  return { success: true }
}

export default function Home() {
  return (
    <Box padding="5">
      <HStack justifyContent="space-between" alignItems="start">
        <VStack alignItems="left">
          <Heading as="h1">Welcome to MealMeter!</Heading>
          <Text>Start tracking your meals and calories today!</Text>
        </VStack>
        <Drawer.Root placement="bottom">
          <Drawer.Backdrop />
          <Drawer.Trigger asChild>
            <Button>
              <LuPlus />
              Add Meal
            </Button>
          </Drawer.Trigger>
          <Portal>
            <Drawer.Backdrop />
            <Drawer.Positioner>
              <Drawer.Content>
                <Drawer.Header>
                  <Drawer.Title>Add Meal</Drawer.Title>
                </Drawer.Header>
                <Drawer.Body>
                  <Form id="meal-form" method="post">
                    <Field.Root>
                      <Field.Label>Meal Type</Field.Label>
                      <RadioGroup.Root defaultValue="1" name='meal-type'>
                        <HStack gap="6">
                          {mealTypes.map((item) => (
                            <RadioGroup.Item
                              key={item.value}
                              value={item.value}
                            >
                              <RadioGroup.ItemHiddenInput />
                              <RadioGroup.ItemIndicator />
                              <RadioGroup.ItemText>
                                {item.label}
                              </RadioGroup.ItemText>
                            </RadioGroup.Item>
                          ))}
                        </HStack>
                      </RadioGroup.Root>
                    </Field.Root>
                    <Field.Root mt="4">
                      <Field.Label>Meal Name</Field.Label>
                      <Input name="meal-name" placeholder="e.g. Grilled Chicken" />
                    </Field.Root>
                    <Field.Root mt="4">
                      <Field.Label>Calories</Field.Label>
                      <Input name="calories" placeholder="e.g. 300" />
                    </Field.Root>
                    <Field.Root mt="4">
                      <Field.Label>Carbs</Field.Label>
                      <Input name="carbs" placeholder="e.g. 50" />
                    </Field.Root>
                    <Field.Root mt="4">
                      <Field.Label>Protein</Field.Label>
                      <Input name="protein" placeholder="e.g. 50" />
                    </Field.Root>
                  </Form>
                </Drawer.Body>
                <Drawer.Footer>
                  <Button form="meal-form" type="submit">
                    Save
                  </Button>
                </Drawer.Footer>
                <Drawer.CloseTrigger asChild>
                  <CloseButton size="sm" />
                </Drawer.CloseTrigger>
              </Drawer.Content>
            </Drawer.Positioner>
          </Portal>
        </Drawer.Root>
      </HStack>
    </Box>
  );
}
