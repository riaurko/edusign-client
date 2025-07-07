import { FaGoogle } from "react-icons/fa6";
import useAuthContext from "../../hooks/useAuthContext";
import toast from "react-hot-toast";
import Button from "../shared/Button";
import { useNavigate } from "react-router";
import api from "../../services/apiClient";

const GoogleSignIn = () => {
	const { signInUserWithGoogle } = useAuthContext();
	const navigate = useNavigate();
	const handleSignIn = () => {
		signInUserWithGoogle()
			.then((userCredentials) => {
				const data = userCredentials?.user;
				const formattedData = {
					first_name: data?.displayName?.split(" ")[0],
					last_name: data?.displayName?.split(" ")[1],
					photo_url: data?.photoURL,
					email: data?.email,
				};
				api.post("/users/google", formattedData)
					// Upon success
					.then((res) => {
						toast.success(
							"Successfully logged in to your account with Google!"
						);
						navigate("/success/authenticate");
					})
					// Upon error
					.catch((error) => {
						if (error.status === 400) {
							navigate("/success/authenticate");
						} else {
							console.error(error);
						}
					});
			})
			.catch((error) => {
				console.error(error.message);
			});
	};
	return (
		<Button
			onClick={handleSignIn}
			customClasses="w-3/4 mx-auto flex items-center justify-center gap-x-3"
		>
			<FaGoogle
				size={20}
				className="fill-light"
			/>
			Sign In with Google
		</Button>
	);
};

export default GoogleSignIn;
