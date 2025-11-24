import {
	Box,
	Button,
	DataList,
	Heading,
	Menu,
	Portal,
	Separator,
	Spacer,
	Text,
} from '@chakra-ui/react';
import { useState } from 'react';
import { LuEllipsis } from 'react-icons/lu';

import type { Route } from './+types';
import { loaderFn } from './loader.server';

export function meta() {
	return [
		{ title: 'Meals - MealMeter' },
		{ name: 'description', content: 'All your meals in one place' },
	];
}

export const loader = loaderFn;

export default function Meals({ loaderData }: Route.ComponentProps) {
	const [drawer, setDrawer] = useState<'edit-meal' | 'delete-meal' | 'none'>(
		'none',
	);

	return (
		<Box p="5">
			<Heading fontSize="2xl">My Meals</Heading>
			<Box as="ul" mt="5">
				{loaderData.map((meal, index) => (
					<Box as="li" key={meal.id}>
						<Box pt={index === 0 ? '0' : '4'} pb="4">
							<Box
								display="flex"
								alignItems="center"
								justifyContent="space-between"
							>
								<Text fontWeight="semibold">{meal.name}</Text>
								<Menu.Root
									onSelect={({ value }) => {
										if (value === 'edit-meal') {
											setDrawer('edit-meal');
										} else if (value === 'delete-meal') {
											setDrawer('delete-meal');
										} else {
											setDrawer('none');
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

						{index < loaderData.length - 1 ? <Separator /> : null}
					</Box>
				))}
			</Box>

			<Spacer height="16" />
		</Box>
	);
}
