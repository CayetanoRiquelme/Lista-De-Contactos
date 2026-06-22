import { useState, useEffect } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";

const AGENDA = "CayetanoRiquelme";

export const AddContact = () => {
	const navigate = useNavigate();
	const { id } = useParams();

	const [contact, setContact] = useState({
		name: "",
		email: "",
		phone: "",
		address: ""
	});

	useEffect(() => {
		if (id) {
			getContact();
		}
	}, [id]);

	const getContact = async () => {
		try {
			const response = await fetch(
				`https://playground.4geeks.com/contact/agendas/${AGENDA}/contacts`
			);

			const data = await response.json();

			const foundContact = data.contacts.find(
				(contact) => contact.id === parseInt(id)
			);

			if (foundContact) {
				setContact({
					name: foundContact.name,
					email: foundContact.email,
					phone: foundContact.phone,
					address: foundContact.address
				});
			}
		} catch (error) {
			console.log(error);
		}
	};

	const handleChange = (e) => {
		setContact({
			...contact,
			[e.target.name]: e.target.value
		});
	};

	const handleSubmit = async (e) => {
		e.preventDefault();

		try {
			if (id) {
				await fetch(
					`https://playground.4geeks.com/contact/agendas/${AGENDA}/contacts/${id}`,
					{
						method: "PUT",
						headers: {
							"Content-Type": "application/json"
						},
						body: JSON.stringify(contact)
					}
				);
			} else {
				await fetch(
					`https://playground.4geeks.com/contact/agendas/${AGENDA}/contacts`,
					{
						method: "POST",
						headers: {
							"Content-Type": "application/json"
						},
						body: JSON.stringify(contact)
					}
				);
			}

			navigate("/");
		} catch (error) {
			console.log(error);
		}
	};

	return (
		<div className="container mt-5">
			<h1 className="text-center mb-4">
				{id ? "Edit Contact" : "Add a new contact"}
			</h1>

			<form onSubmit={handleSubmit}>
				<input
					type="text"
					name="name"
					className="form-control mb-3"
					placeholder="Full Name"
					value={contact.name}
					onChange={handleChange}
				/>

				<input
					type="email"
					name="email"
					className="form-control mb-3"
					placeholder="Email"
					value={contact.email}
					onChange={handleChange}
				/>

				<input
					type="text"
					name="phone"
					className="form-control mb-3"
					placeholder="Phone"
					value={contact.phone}
					onChange={handleChange}
				/>

				<input
					type="text"
					name="address"
					className="form-control mb-3"
					placeholder="Address"
					value={contact.address}
					onChange={handleChange}
				/>

				<button
					type="submit"
					className="btn btn-primary w-100"
				>
					Save
				</button>
			</form>

			<Link to="/">
				<p className="mt-3">or get back to contacts</p>
			</Link>
		</div>
	);
};
