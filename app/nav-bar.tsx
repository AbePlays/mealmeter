import { Box } from '@chakra-ui/react';
import { LuChartSpline, LuDumbbell, LuHouse, LuSalad } from 'react-icons/lu';
import { type NavLinkProps, NavLink as RRNavLink } from 'react-router';

function NavLink(
	props: NavLinkProps & { icon: React.ReactNode; label: string },
) {
	const { icon, label, ...rest } = props;
	return (
		<RRNavLink {...rest}>
			{({ isActive }) => (
				<Box
					color={isActive ? undefined : 'fg.subtle'}
					display="grid"
					gap="1"
					justifyItems="center"
					fontSize="sm"
				>
					{icon}
					{label}
				</Box>
			)}
		</RRNavLink>
	);
}

export function NavBar() {
	return (
		<Box
			as="nav"
			bg="bg.muted"
			bottom={0}
			display="flex"
			justifyContent="space-evenly"
			left={0}
			position="fixed"
			pb="8"
			pt="4"
			px="2"
			right={0}
		>
			<NavLink
				icon={<LuHouse size={20} />}
				label="Home"
				to="/"
				viewTransition
			/>
			<NavLink
				icon={<LuChartSpline size={20} />}
				label="Insights"
				to="/insights"
				viewTransition
			/>
			<NavLink
				icon={<LuSalad size={20} />}
				label="Meals"
				to="/meals"
				viewTransition
			/>
			<NavLink
				icon={<LuDumbbell size={20} />}
				label="Activity"
				to="/activity"
				viewTransition
			/>
		</Box>
	);
}
