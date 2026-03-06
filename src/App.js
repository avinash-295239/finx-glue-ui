import React, { useState } from 'react';

const services = [
  {
    name: "finx-glue-party-reference-data-directory-service",
    description: "Manages and provides access to party reference data, including party profiles, roles, and relationships, following BIAN 'Party Reference Data Directory' standards.",
    swagger: "https://gateway.ustfinx.com/party-reference-data-directory/swagger-ui/index.html"
  },
  {
    name: "finx-glue-savings-account-service",
    description: "Handles the management and retrieval of savings account information, supporting account lifecycle, balances, and transactions as per BIAN 'Savings Account' specifications.",
    swagger: "https://gateway.ustfinx.com/savings-account/swagger-ui/index.html"
  },
  {
    name: "finx-glue-document-directory-service",
    description: "Provides document management capabilities, including storage, retrieval, and classification of documents, aligned with BIAN 'Document Services'.",
    swagger: "https://gateway.ustfinx.com/document-directory-config/swagger-ui/index.html"
  },
  {
    name: "finx-glue-current-account-service",
    description: "Manages and provides access to current account information, including account details, transactions, and balances, following BIAN 'Current Account' standards.",
    swagger: "https://gateway.ustfinx.com/CurrentAccount/swagger-ui/index.html"
  },
  {
    name: "finx-glue-term-deposit-service",
    description: "Manages and provides access to term deposit information, including account details, transactions, and balances, following BIAN 'Term Deposit' standards.",
    swagger: "https://gateway.ustfinx.com/term-deposit/swagger-ui/index.html"
  },
  {
    name: "finx-glue-customer-agreement-service",
    description: "Manages and provides access to customer agreement information, including agreement details, terms, and conditions, following BIAN 'Customer Agreement' standards.",
    swagger: "https://gateway.ustfinx.com/customer-agreement/swagger-ui/index.html"
  },
  {
    name: "finx-glue-customer-products-and-services-directory-service",
    description: "Manages and provides access to customer product and service information, including product details, pricing, and availability, following BIAN 'Customer Products and Services Directory' standards.",
    swagger: "https://gateway.ustfinx.com/customer-product-and-service-directory/swagger-ui/index.html"
  },
  {
    name: "finx-glue-position-keeping-service",
    description: "Manages and provides access to position keeping information, including position details, pricing, and availability, following BIAN 'Position Keeping' standards.",
    swagger: "https://gateway.ustfinx.com/PositionKeeping/swagger-ui/index.html"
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

function ServiceCard({ service }) {
  const [hover, setHover] = useState(false);

  return (
    <li
      style={hover ? cardStylesHover : cardStyles}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      tabIndex={0}
    >
      {/* Use a flex column for main content, let button always stay bottom */}
      <div style={{ flexGrow: 1 }}>
        <div style={serviceHeader}>{service.name}</div>
        <div style={descriptionStyle}>{service.description}</div>
      </div>
      <div style={{ marginTop: "auto" }}>
        <a
          href={service.swagger}
          style={swaggerButtonStyle}
          target="_blank"
          rel="noopener noreferrer"
        >
          Open Swagger
        </a>
      </div>
    </li>
  );
}

export default function App() {
  const [search, setSearch] = useState("");

  const filtered = services.filter(
    s =>
      s.name.toLowerCase().includes(search.toLowerCase()) ||
      s.description.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={mainStyles}>
      <div style={wrapperStyles}>
        <h1 style={headerStyles}>Finx Glue Services Swagger Directory</h1>
        <input
          type="text"
          placeholder="Search by name or description..."
          value={search}
          style={searchBarStyles}
          onChange={e => setSearch(e.target.value)}
        />
        <ul style={listStyles}>
          {(filtered.length > 0 ? filtered : services).map(s => (
            <ServiceCard key={s.name} service={s} />
          ))}
        </ul>
        {filtered.length === 0 && (
          <div style={{ color: "#b72020", textAlign: "center", marginTop: 32 }}>
            No matching services found.
          </div>
        )}
      </div>
    </div>
  );
}