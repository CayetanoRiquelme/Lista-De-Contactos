import { useEffect } from "react";
import { Link } from "react-router-dom";
import useGlobalReducer from "../hooks/useGlobalReducer";

const AGENDA = "CayetanoRiquelme";

export const Home = () => {
	const { store, dispatch } = useGlobalReducer();

	const getContacts = async () => {
		try {
			const response = await fetch(
				`https://playground.4geeks.com/contact/agendas/${AGENDA}/contacts`
			);

			const data = await response.json();

			dispatch({
				type: "set_contacts",
				payload: Array.isArray(data.contacts)
					? data.contacts
					: []
			});
		} catch (error) {
			console.log(error);
		}
	};

	const deleteContact = async (id) => {
		try {
			await fetch(
				`https://playground.4geeks.com/contact/agendas/${AGENDA}/contacts/${id}`,
				{
					method: "DELETE"
				}
			);

			getContacts();
		} catch (error) {
			console.log(error);
		}
	};

	useEffect(() => {
		getContacts();
	}, []);

	return (
		<div className="container mt-4">
			{Array.isArray(store.contacts) &&
				store.contacts.map((contact) => (
					<div
						key={contact.id}
						className="card mb-3 p-3"
					>
						<h4>{contact.name}</h4>
						<p>{contact.address}</p>
						<p>{contact.phone}</p>
						<p>{contact.email}</p>

						<div>
							<Link
								to={`/edit-contact/${contact.id}`}
								className="btn btn-warning me-2"
							>
								Edit
							</Link>

							<button
								className="btn btn-danger"
								onClick={() => deleteContact(contact.id)}
							>
								Delete
							</button>
						</div>
					</div>
				))}
		</div>
	);
};
