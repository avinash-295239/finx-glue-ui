import React, { useState } from 'react';
import SwaggerViewer from './SwaggerViewer';

const services = [
	{
		name: "finx-glue-party-reference-data-directory-service",
		description: "Manages and provides access to party reference data, including party profiles, roles, and relationships, following BIAN 'Party Reference Data Directory' standards.",
		swagger: "https://gateway.ustfinx.com/party-reference-data-directory/api-docs"
	},
	{
		name: "finx-glue-savings-account-service",
		description: "Handles the management and retrieval of savings account information, supporting account lifecycle, balances, and transactions as per BIAN 'Savings Account' specifications.",
		swagger: "https://gateway.ustfinx.com/savings-account/api-docs"
	},
	{
		name: "finx-glue-document-directory-service",
		description: "Provides document management capabilities, including storage, retrieval, and classification of documents, aligned with BIAN 'Document Services'.",
		swagger: "https://gateway.ustfinx.com/document-directory/api-docs"
	},
	{
		name: "finx-glue-current-account-service",
		description: "Manages and provides access to current account information, including account details, transactions, and balances, following BIAN 'Current Account' standards.",
		swagger: "https://gateway.ustfinx.com/CurrentAccount/api-docs"
	},
	{
		name: "finx-glue-term-deposit-service",
		description: "Manages and provides access to term deposit information, including account details, transactions, and balances, following BIAN 'Term Deposit' standards.",
		swagger: "https://gateway.ustfinx.com/term-deposit/api-docs"
	},
	{
		name: "finx-glue-customer-agreement-service",
		description: "Manages and provides access to customer agreement information, including agreement details, terms, and conditions, following BIAN 'Customer Agreement' standards.",
		swagger: "https://gateway.ustfinx.com/customer-agreement/api-docs"
	},
	{
		name: "finx-glue-customer-products-and-services-directory-service",
		description: "Manages and provides access to customer product and service information, including product details, pricing, and availability, following BIAN 'Customer Products and Services Directory' standards.",
		swagger: "https://gateway.ustfinx.com/customer-product-and-service-directory/api-docs"
	},
	{
		name: "finx-glue-position-keeping-service",
		description: "Manages and provides access to position keeping information, including position details, pricing, and availability, following BIAN 'Position Keeping' standards.",
		swagger: "https://gateway.ustfinx.com/PositionKeeping/v1/api-docs"
	}
];

const mainStyles = {
	fontFamily: "'Segoe UI', 'Helvetica Neue', Arial, 'Liberation Sans', sans-serif",
	background: "linear-gradient(135deg, #f0f4fd 0%, #fdf6f0 100%)",
	minHeight: "100vh",
	margin: 0,
	padding: 0,
};

const wrapperStyles = {
	maxWidth: 900,
	margin: "50px auto",
	padding: "32px 8px",
	borderRadius: 16,
	background: "#fff",
	boxShadow: "0 6px 32px rgba(42,63,114,.09)",
};

const headerStyles = {
	marginBottom: 18,
	color: "#273360",
	letterSpacing: "1.1px",
	fontWeight: 700,
	textAlign: "center",
};

const searchBarStyles = {
	margin: "0 auto 28px auto",
	display: "block",
	width: "100%",
	maxWidth: 380,
	fontSize: "1.1rem",
	padding: "10px 16px",
	border: "1px solid #b4bdcf",
	borderRadius: 7,
	background: "#fafbff",
	boxSizing: "border-box"
};

// 3-column grid responsive
const listStyles = {
	listStyle: 'none',
	margin: 0,
	padding: 0,
	display: "grid",
	gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
	gap: 24,
};

const cardStyles = {
	background: "linear-gradient(90deg, #f7faff 30%, #fdf9fc 100%)",
	border: '1px solid #e2e6f0',
	borderRadius: 12,
	padding: "30px 24px 24px 24px",
	boxShadow: "0 2px 14px #e0e6fa",
	transition: "box-shadow .18s, border-color .18s",
	display: "flex",
	flexDirection: "column",
	justifyContent: "space-between",
	minHeight: 210,
};

const cardStylesHover = {
	...cardStyles,
	boxShadow: "0 8px 30px #c6d6fa",
	borderColor: "#82b6f9"
};

const serviceHeader = {
	fontWeight: "bold",
	fontSize: "1.15rem",
	color: "#185adb",
	margin: "0 0 4px 0",
	wordBreak: "break-all"
};

const descriptionStyle = {
	color: "#41496a",
	fontSize: "1rem",
	margin: "0 0 8px 0",
};

const swaggerButtonStyle = {
	alignSelf: "flex-start",
	textDecoration: "none",
	background: "linear-gradient(90deg, #549ff2 60%, #51f7ea 100%)",
	color: "#1d2441",
	fontWeight: 600,
	border: "none",
	padding: "8px 20px",
	borderRadius: 6,
	fontSize: "1rem",
	cursor: "pointer",
	boxShadow: "0 2px 8px #c6d6fa",
	transition: "box-shadow .14s",
	marginTop: 4,
};

function ServiceCard({ service, onOpenSwagger }) {
	const [hover, setHover] = useState(false);

	return (
		<li
			style={hover ? cardStylesHover : cardStyles}
			onMouseEnter={() => setHover(true)}
			onMouseLeave={() => setHover(false)}
			tabIndex={0}
		>
			<div style={{ flexGrow: 1 }}>
				<div style={serviceHeader}>{service.name}</div>
				<div style={descriptionStyle}>{service.description}</div>
			</div>
			<div style={{ marginTop: "auto" }}>
				<button
					style={swaggerButtonStyle}
					onClick={() => onOpenSwagger && onOpenSwagger()}
				>
					Open Swagger
				</button>
			</div>
		</li>
	);
}

export default function App() {
	const [token, setToken] = useState(null);
	const [loginData, setLoginData] = useState({
		username: '',
		password: ''
	});
	const [loading, setLoading] = useState(false);
	const [error, setError] = useState('');
	const [search, setSearch] = useState('');
	const [swaggerUrl, setSwaggerUrl] = useState(null);

	const handleChange = (e) => {
		setLoginData({ ...loginData, [e.target.name]: e.target.value });
	};

	const handleLogin = async (e) => {
		e.preventDefault();
		setLoading(true);
		setError('');
		try {
			const res = await fetch('/api/auth', {
				method: 'POST',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify({
					username: loginData.username,
					password: loginData.password
				}),
			});
			if (!res.ok) throw new Error('Invalid credentials');
			const data = await res.json();
			setToken(data.access_token);
		} catch (err) {
			setError('Login failed. Please check your credentials.');
		} finally {
			setLoading(false);
		}
	};

	const handleLogout = () => {
		setToken(null);
		setLoginData({ username: '', password: '' });
	};

	const filteredServices = services.filter(s =>
		s.name.toLowerCase().includes(search.toLowerCase()) ||
		s.description.toLowerCase().includes(search.toLowerCase())
	);

	return (
		<div style={mainStyles}>
			<div style={wrapperStyles}>
				<h1 style={headerStyles}>Finx Glue API Services</h1>
				{swaggerUrl && token && (
					<SwaggerViewer url={swaggerUrl} token={token} onClose={() => setSwaggerUrl(null)} />
				)}
				{!token ? (
					<form onSubmit={handleLogin} style={{ maxWidth: 400, margin: '0 auto 32px auto', padding: 24, background: '#f7faff', borderRadius: 8, boxShadow: '0 2px 8px #e0e6fa' }}>
						<h2 style={{ marginBottom: 16, color: '#185adb' }}>Login to Access APIs</h2>
						<input name="username" placeholder="Username" value={loginData.username} onChange={handleChange} required style={{ width: '100%', marginBottom: 10, padding: 8 }} />
						<input name="password" type="password" placeholder="Password" value={loginData.password} onChange={handleChange} required style={{ width: '100%', marginBottom: 10, padding: 8 }} />
						<button type="submit" disabled={loading} style={{ ...swaggerButtonStyle, width: '100%' }}>{loading ? 'Logging in...' : 'Login'}</button>
						{error && <div style={{ color: 'red', marginTop: 10 }}>{error}</div>}
					</form>
				) : (
					<>
						<div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 18 }}>
							<input
								type="text"
								placeholder="Search services..."
								value={search}
								onChange={e => setSearch(e.target.value)}
								style={searchBarStyles}
							/>
							<button onClick={handleLogout} style={{ ...swaggerButtonStyle, background: '#f66', color: '#fff', marginLeft: 16 }}>Logout</button>
						</div>
						<ul style={listStyles}>
							{filteredServices.map(service => (
								<ServiceCard key={service.name} service={service} onOpenSwagger={() => setSwaggerUrl(service.swagger)} />
							))}
						</ul>
					</>
				)}
			</div>
		</div>
	);
}