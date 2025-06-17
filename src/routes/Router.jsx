import { createBrowserRouter } from "react-router";
import Root from "../layouts/Root";
import Home from "../pages/Home";
import SignUpPage from "../pages/SignUpPage";
import SignInPage from "../pages/SignInPage";
import CreateAssignment from "../pages/CreateAssignment";
import ViewAssignments from "../pages/ViewAssignments";
import AssignmentDetails from "../pages/AssignmentDetails";
import UpdateAssignment from "../pages/UpdateAssignment";
import MySubmissions from "../pages/MySubmissions";
import PendingSubmissions from "../pages/PendingSubmissions";
import GiveMarks from "../pages/GiveMarks";

const Router = createBrowserRouter([
	{
		path: "/",
		Component: Root,
		children: [
			{
				index: true,
				Component: Home,
			},
			{
				path: "/signup",
				Component: SignUpPage,
			},
			{
				path: "/signin",
				Component: SignInPage,
			},
			{
				path: "/assignments",
				Component: ViewAssignments,
			},
			{
				path: "/assignments/details/:id",
				Component: AssignmentDetails,
			},
			{
				path: "/assignments/create",
				Component: CreateAssignment,
			},
			{
				path: "/assignments/update/:id",
				Component: UpdateAssignment,
			},
			{
				path: "/submissions/mine",
				Component: MySubmissions,
			},
			{
				path: "/submissions/pending",
				Component: PendingSubmissions,
			},
			{
				path: "/submissions/give-marks/:id",
				Component: GiveMarks,
			},
		],
	},
]);

export default Router;
