import {
	Bleed,
	Box,
	Button,
	CloseButton,
	DataList,
	Field,
	Heading,
	Input,
	InputGroup,
	Menu,
	Portal,
	Separator,
	Spacer,
	Text,
} from '@chakra-ui/react';
import { useEffect, useState } from 'react';
import { LuEllipsis, LuSearch } from 'react-icons/lu';
import { Form, useSearchParams } from 'react-router';

import type { mealsTable } from '~/db/schema';
import { pluralize } from '~/utils/pluralize';
import type { Route } from './+types';
import { actionFn } from './action.server';
import { DeleteMealDrawer } from './delete-meal-drawer';
import { EditMealDrawer } from './edit-meal-drawer';
import { loaderFn } from './loader.server';

export function meta() {
	return [
		{ title: 'Meals - MealMeter' },
		{ name: 'description', content: 'All your meals in one place' },
	];
}

export const loader = loaderFn;

export const action = actionFn;

export default function Meals({
	actionData,
	loaderData,
}: Route.ComponentProps) {
	const [drawer, setDrawer] = useState<{
		type: 'edit-meal' | 'delete-meal' | 'none';
		meta: { meal: typeof mealsTable.$inferSelect | null };
	}>({ type: 'none', meta: { meal: null } });
	const [searchParams, setSearchParams] = useSearchParams();

	useEffect(() => {
		if (actionData?.success) {
			setDrawer({ type: 'none', meta: { meal: null } });
		}
	}, [actionData]);

	return (
		<Box p="5">
			<Heading as="h1" fontSize="2xl">
				My Meals
			</Heading>

			<Form>
				<Field.Root mt="5">
					<InputGroup
						startElement={<LuSearch size="16" />}
						endElement={
							<CloseButton
								color="fg.muted"
								mr="-2"
								onClick={(e) => {
									setSearchParams({ search: '' });
									e.currentTarget.form?.reset();
								}}
								size="xs"
							/>
						}
					>
						<Input
							aria-label="Search meals"
							defaultValue={searchParams.get('search') || ''}
							fontSize="md"
							onChange={(e) => setSearchParams({ search: e.target.value })}
							name="search"
							placeholder="Search meals"
							type="search"
						/>
					</InputGroup>
				</Field.Root>
			</Form>

			<Box as="ul" mt="5">
				{loaderData.map((meal, index) => (
					<Box as="li" key={meal.id}>
						<Box pt={index === 0 ? '0' : '4'} pb="4">
							<Box display="flex" justifyContent="space-between">
								<Box>
									<Text as="span" fontWeight="semibold">
										{meal.name}
									</Text>
									<Text
										as="span"
										color="fg.muted"
										display="block"
										fontSize="sm"
									>
										{meal.servingSize} {pluralize(meal.servingSize, 'unit')} per
										serving
									</Text>
								</Box>
								<Menu.Root
									onSelect={({ value }) => {
										if (value === 'edit-meal') {
											setDrawer({ type: 'edit-meal', meta: { meal } });
										} else if (value === 'delete-meal') {
											setDrawer({ type: 'delete-meal', meta: { meal } });
										} else {
											setDrawer({ type: 'none', meta: { meal: null } });
										}
									}}
								>
									<Menu.Trigger asChild>
										<Button color="fg.muted" size="sm" variant="ghost">
											<LuEllipsis />
										</Button>
									</Menu.Trigger>
									<Portal>
										<Menu.Positioner>
											<Menu.Content>
												<Menu.Item value="edit-meal">Edit</Menu.Item>
												<Menu.Separator />
												<Menu.Item value="delete-meal">Delete</Menu.Item>
											</Menu.Content>
										</Menu.Positioner>
									</Portal>
								</Menu.Root>
							</Box>

							<DataList.Root gap="0" mt="2" orientation="horizontal">
								<DataList.Item>
									<DataList.ItemLabel>Calories</DataList.ItemLabel>
									<DataList.ItemValue>{meal.calories} kcal</DataList.ItemValue>
								</DataList.Item>
								<DataList.Item>
									<DataList.ItemLabel>Carbs</DataList.ItemLabel>
									<DataList.ItemValue>
										{meal.carbohydrates} gm
									</DataList.ItemValue>
								</DataList.Item>
								<DataList.Item>
									<DataList.ItemLabel>Protein</DataList.ItemLabel>
									<DataList.ItemValue>{meal.protein} gm</DataList.ItemValue>
								</DataList.Item>
								<DataList.Item>
									<DataList.ItemLabel>Fat</DataList.ItemLabel>
									<DataList.ItemValue>{meal.fat} gm</DataList.ItemValue>
								</DataList.Item>
							</DataList.Root>
						</Box>

						{index < loaderData.length - 1 ? (
							<Bleed inline="5">
								<Separator />
							</Bleed>
						) : null}
					</Box>
				))}
			</Box>

			<Spacer height="20" />

			<EditMealDrawer
				meal={drawer.meta.meal}
				open={drawer.type === 'edit-meal'}
				onOpenChange={({ open }) =>
					setDrawer(
						open
							? { type: 'edit-meal', meta: { meal: null } }
							: { type: 'none', meta: { meal: null } },
					)
				}
				placement="bottom"
			/>

			<DeleteMealDrawer
				meal={drawer.meta.meal}
				open={drawer.type === 'delete-meal'}
				onOpenChange={({ open }) =>
					setDrawer(
						open
							? { type: 'delete-meal', meta: { meal: null } }
							: { type: 'none', meta: { meal: null } },
					)
				}
				placement="bottom"
			/>
		</Box>
	);
}
