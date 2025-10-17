// BienTableEditable.jsx
import { useState } from "react";
import { FiPrinter } from "react-icons/fi";
import QRCode from "qrcode";
import { formatDate, formatPeriod } from "../FormatDate";
import logoPath from "../../public/static/images/logo.jpeg"; // ✅ Ajout du logo

export const ChosenList = ({ props }) => {
  const { clients, user, startDate, endDate } = props;
  console.log(user)
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage] = useState(10);
  const [selectedRows, setSelectedRows] = useState(new Set());
  const periodText = ` Period: ${formatPeriod(startDate, endDate)}`;

  // Sélection d'une ligne
  const toggleRowSelection = (id) => {
    setSelectedRows((prev) => {
      const newSet = new Set(prev);
      if (newSet.has(id)) newSet.delete(id);
      else newSet.add(id);
      return newSet;
    });
  };

  const qrText = `
        More information on User
        -------------------------------
        Full name: ${user?.full_name}
        Phone numner: ${user?.telephone}
        Role: ${user.role}
        `;

  // ✅ Fonction pour convertir le logo en base64
  const getLogoBase64 = async () => {
    const response = await fetch(logoPath);
    const blob = await response.blob();
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onloadend = () => resolve(reader.result);
      reader.onerror = reject;
      reader.readAsDataURL(blob);
    });
  };

  // Imprimer biens filtrés ou sélectionnés
  const handlePrint = async () => {
    const allclients = clients;
    const biensToPrint =
      selectedRows.size > 0
        ? allclients.filter((c) => selectedRows.has(c.id))
        : allclients;

    const tableRows = biensToPrint
      .map(
        (c, i) => `
        <tr>
            <td>${i + 1}</td>
            <td>${c.post_name || "N/A"}</td>
            <td>${c.religion || "N/A"}</td>
            <td>${c.gender || "N/A"}</td>
            <td>${c.client_phone}</td>
            <td>${formatDate(c.taken_at)}</td>
        </tr>
        `
      )
      .join("");

    const qrDataUrl = await QRCode.toDataURL(qrText);
    const logoDataUrl = await getLogoBase64(); // ✅ Ajout du logo

    const printWindow = window.open("", "_blank");
    printWindow.document.write(`
        <html>
            <head>
            <title>Imprimer Biens</title>
            <style>
                body {
                font-family: Arial, sans-serif;
                margin: 20px;
                }
                table {
                width: 100%;
                border-collapse: collapse;
                margin-top: 20px;
                }
                th, td {
                border: 1px solid #000;
                padding: 8px;
                text-align: left;
                }
                th {
                background-color: #f0f0f0;
                }
                .flex {
                display: flex;
                justify-content: space-between;
                align-items: center;
                margin-bottom: 20px;
                }
                .qr img {
                border: 2px solid #000;
                padding: 4px;
                border-radius: 8px;
                }
                .logo {
                width: 80px;
                height: 80px;
                object-fit: contain;
                margin-bottom: 10px;
                }
            </style>
            </head>
            <body>
           <div class="header" style="
  display: flex; 
  justify-content: space-between; 
  align-items: center;
  margin-bottom: 20px;
">
  <div style="text-align: left;">
    <img src="${logoDataUrl}" alt="Logo" style="width: 80px; height: auto; margin-bottom: 5px;" />
    <h2 style="margin: 0;">FRANCKLIN JOB COMPANY</h2>
    <h3 style="margin: 0;">Bujumbura - Kigobe</h3>
    <h4 style="margin: 5px 0;">Responsible: ${user?.full_name}</h4>
    <p style="margin: 0;">CLIENTS LIST - ${periodText}</p>
  </div>

  <div style="text-align: right;">
    <img src="${qrDataUrl}" alt="QR Code" style="width: 100px; height: 100px;" />
  </div>
</div>

            </div>
            <table>
                <thead>
                <tr>
                    <th>#</th>
                    <th>Full name</th>
                    <th>Religion</th>
                    <th>Gender</th>
                    <th>Phone number</th>
                    <th>Date</th>
                </tr>
                </thead>
                <tbody>
                ${tableRows}
                </tbody>
            </table>
            </body>
        </html>
        `);

    printWindow.document.close();
    printWindow.focus();
    printWindow.print();
    printWindow.close();
  };

  // Pagination
  const indexOfLast = currentPage * itemsPerPage;
  const indexOfFirst = indexOfLast - itemsPerPage;
  const currClients = clients.slice(indexOfFirst, indexOfLast);
  const totalPages = Math.ceil(clients.length / itemsPerPage);
  const changePage = (page) => setCurrentPage(page);

  return (
    <div className="p-6 min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Titre + recherche + imprimer */}
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center mb-6 gap-4">
        <h3 className="text-2xl text-center font-bold text-gray-900 dark:text-gray-100">
          CHOSEN CLIENTS
        </h3>
        <div className="flex gap-2 ml-auto flex-wrap">
          <button
            onClick={handlePrint}
            className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg shadow hover:bg-green-700 transition"
          >
            <FiPrinter /> Print
          </button>
        </div>
      </div>

      {/* Desktop Table */}
      
        {/* Desktop Table */}
        <div className="overflow-x-auto rounded-lg shadow border border-gray-200 dark:border-gray-700">
            <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
            <thead className="bg-gray-100 dark:bg-gray-700 sticky top-0 z-10">
                <tr>
                    <th className="px-4 py-3 text-center text-sm font-semibold text-gray-700 dark:text-gray-200">
                        <input
                        type="checkbox"
                        className="ml-2 rounded"
                        onChange={e => {
                            if (e.target.checked) setSelectedRows(new Set(clients.map(b => b.id)));
                            else setSelectedRows(new Set());
                        }}
                        checked={selectedRows.size === clients.length && clients.length > 0}
                        />
                    </th>
                    {["#", "Full name", "Religion", "Gender", "Phone number", "Date"].map(h => (
                        <th key={h} className="px-4 py-3 text-left text-sm font-semibold text-gray-700 dark:text-gray-200">{h}</th>
                    ))}
                </tr>
            </thead>
            <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
                {currClients.map((c,i) => {
                    const isSelected = selectedRows.has(c.id);
                return (
                    <tr key={i} className="hover:bg-gray-50 dark:hover:bg-gray-700 transition">
                        <td className="px-3 py-2 text-center">
                            <input
                            type="checkbox"
                            checked={isSelected}
                            onChange={() => toggleRowSelection(c.id)}
                            className="rounded"
                            />
                        </td>
                        <td className="px-3 py-2 text-gray-800 dark:text-gray-100">{i+1}</td>
                        <td className="px-3 py-2 text-gray-800 dark:text-gray-100">{c.post_name}</td>
                        <td className="px-3 py-2 text-gray-800 dark:text-gray-100">{c.religion}</td>
                        <td className="px-3 py-2 text-gray-800 dark:text-gray-100">{c.gender}</td>
                        <td className="px-3 py-2 text-gray-800 dark:text-gray-100">{c.client_phone}</td>
                        <td className="px-3 py-2 text-gray-800 dark:text-gray-100">{formatDate(c.taken_at)}</td>


                    </tr>
                )
                })}
            </tbody>
            </table>
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
            <div className="mt-4 flex justify-center gap-2 flex-wrap">
            {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
                <button
                key={page}
                onClick={() => changePage(page)}
                className={`px-3 py-1 rounded border ${page === currentPage ? "bg-blue-500 text-white" : "bg-white text-gray-700"} hover:bg-blue-500 hover:text-white transition`}
                >
                {page}
                </button>
            ))}
            </div>
        )}
    </div>
  );
};