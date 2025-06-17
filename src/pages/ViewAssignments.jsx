import { useEffect, useState } from "react";
import AssignmentCard from "../components/shared/AssignmentCard";
import api from "../services/apiClient";
import toast from "react-hot-toast";

const ViewAssignments = () => {
	const [assignments, setAssignments] = useState(null);
	useEffect(() => {
		api.get("/assignments")
			.then((res) => setAssignments(res.data))
			.catch((error) => toast.error(error));
	}, []);
	return (
		<main className="py-24">
			<section className="max-w-8xl mx-auto space-y-10">
				{/* Heading Text */}
				<h2 className="text-4xl font-bold text-center text-primary">All Assignments</h2>
				{/* Assignments List */}
				<div className="flex flex-col gap-y-6">
					{assignments?.map((assignment) => (
						<AssignmentCard key={assignment._id}>{assignment}</AssignmentCard>
					))}
				</div>
			</section>
		</main>
	);
};

export default ViewAssignments;
