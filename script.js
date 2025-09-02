/*
 * Cogniveaux Portal – basic client‑side interactivity
 *
 * This script powers the simple CRM, POS, finance, task, campaign and service
 * modules contained in each role dashboard. It listens for form submissions,
 * appends the submitted data to the corresponding table and updates a very
 * basic analytics summary. These interactions are purely front‑end and do not
 * communicate with any backend; they are intended as placeholders for future
 * integrations.
 */

// Wait for the DOM to be ready before attaching event handlers
document.addEventListener('DOMContentLoaded', () => {
  // Attach handlers if forms exist on the page. Each role page may or may
  // not include every form, so we guard against null elements.
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', handleContactSubmit);
  }

  const posForm = document.getElementById('posForm');
  if (posForm) {
    posForm.addEventListener('submit', handlePosSubmit);
  }

  const financeForm = document.getElementById('financeForm');
  if (financeForm) {
    financeForm.addEventListener('submit', handleFinanceSubmit);
  }

  const taskForm = document.getElementById('taskForm');
  if (taskForm) {
    taskForm.addEventListener('submit', handleTaskSubmit);
  }

  const campaignForm = document.getElementById('campaignForm');
  if (campaignForm) {
    campaignForm.addEventListener('submit', handleCampaignSubmit);
  }

  const serviceForm = document.getElementById('serviceForm');
  if (serviceForm) {
    serviceForm.addEventListener('submit', handleServiceSubmit);
  }

  const taxForm = document.getElementById('taxForm');
  if (taxForm) {
    taxForm.addEventListener('submit', handleTaxSubmit);
  }

  // New forms for quotes, inventory and tickets
  const quoteForm = document.getElementById('quoteForm');
  if (quoteForm) {
    quoteForm.addEventListener('submit', handleQuoteSubmit);
  }

  const inventoryForm = document.getElementById('inventoryForm');
  if (inventoryForm) {
    inventoryForm.addEventListener('submit', handleInventorySubmit);
  }

  const ticketForm = document.getElementById('ticketForm');
  if (ticketForm) {
    ticketForm.addEventListener('submit', handleTicketSubmit);
  }

  // Initialise analytics counts when the page loads
  updateAnalytics();
});

// Utility to append a row to a table body. Accepts an array of cell values.
function appendRow(tableId, cells) {
  const table = document.getElementById(tableId);
  if (!table) return;
  const tbody = table.getElementsByTagName('tbody')[0];
  const row = tbody.insertRow();
  cells.forEach(text => {
    const cell = row.insertCell();
    cell.textContent = text;
  });
}

// Handle submission of the CRM contact form
function handleContactSubmit(event) {
  event.preventDefault();
  const name = document.getElementById('leadName').value.trim();
  const email = document.getElementById('leadEmail').value.trim();
  const status = document.getElementById('leadStatus').value;
  if (name && email) {
    appendRow('contactTable', [name, email, status]);
    // Reset the form fields
    event.target.reset();
    updateAnalytics();
  }
}

// Handle submission of the POS form (shopping cart)
function handlePosSubmit(event) {
  event.preventDefault();
  const item = document.getElementById('item').value.trim();
  const quantity = parseFloat(document.getElementById('quantity').value);
  const price = parseFloat(document.getElementById('price').value);
  if (item && !isNaN(quantity) && !isNaN(price)) {
    const total = (quantity * price).toFixed(2);
    appendRow('cartTable', [item, quantity, price.toFixed(2), total]);
    event.target.reset();
    updateAnalytics();
  }
}

// Handle submission of the finance form (record keeping)
function handleFinanceSubmit(event) {
  event.preventDefault();
  const date = document.getElementById('financeDate').value;
  const description = document.getElementById('financeDescription').value.trim();
  const amount = parseFloat(document.getElementById('financeAmount').value);
  const category = document.getElementById('financeCategory').value;
  if (date && description && !isNaN(amount)) {
    appendRow('financeTable', [date, description, amount.toFixed(2), category]);
    event.target.reset();
    updateAnalytics();
  }
}

// Handle submission of the task form
function handleTaskSubmit(event) {
  event.preventDefault();
  const taskName = document.getElementById('taskName').value.trim();
  const deadline = document.getElementById('deadline').value;
  if (taskName && deadline) {
    appendRow('taskTable', [taskName, deadline]);
    event.target.reset();
    updateAnalytics();
  }
}

// Handle submission of the marketing campaign form
function handleCampaignSubmit(event) {
  event.preventDefault();
  const name = document.getElementById('campaignName').value.trim();
  const channel = document.getElementById('channel').value;
  if (name) {
    appendRow('campaignTable', [name, channel]);
    event.target.reset();
    updateAnalytics();
  }
}

// Handle submission of the service request form
function handleServiceSubmit(event) {
  event.preventDefault();
  const service = document.getElementById('service').value.trim();
  const details = document.getElementById('details').value.trim();
  if (service) {
    appendRow('serviceTable', [service, details]);
    event.target.reset();
    updateAnalytics();
  }
}

// Handle submission of the tax estimation form
function handleTaxSubmit(event) {
  event.preventDefault();
  const income = parseFloat(document.getElementById('income').value);
  const expenses = parseFloat(document.getElementById('expenses').value);
  if (!isNaN(income) && !isNaN(expenses)) {
    const taxable = income - expenses;
    const estimatedTax = taxable > 0 ? taxable * 0.15 : 0; // simple 15% tax estimate
    const output = document.getElementById('taxOutput');
    if (output) {
      output.textContent = `Estimated tax: $${estimatedTax.toFixed(2)}`;
    }
    event.target.reset();
  }
}

// Handle submission of the quote/document management form
function handleQuoteSubmit(event) {
  event.preventDefault();
  const item = document.getElementById('quoteItem').value.trim();
  const quantity = parseFloat(document.getElementById('quoteQuantity').value);
  const price = parseFloat(document.getElementById('quotePrice').value);
  const attachment = document.getElementById('quoteAttachment').value.trim();
  if (item && !isNaN(quantity) && !isNaN(price)) {
    const total = (quantity * price).toFixed(2);
    appendRow('quoteTable', [item, quantity, price.toFixed(2), total, attachment]);
    event.target.reset();
    updateAnalytics();
  }
}

// Handle submission of the inventory management form
function handleInventorySubmit(event) {
  event.preventDefault();
  const item = document.getElementById('inventoryItem').value.trim();
  const quantity = parseInt(document.getElementById('inventoryQuantity').value, 10);
  const threshold = parseInt(document.getElementById('reorderThreshold').value, 10);
  if (item && !isNaN(quantity) && !isNaN(threshold)) {
    // Determine low stock status
    const status = quantity <= threshold ? 'Low' : 'OK';
    appendRow('inventoryTable', [item, quantity, threshold, status]);
    event.target.reset();
    updateAnalytics();
  }
}

// Handle submission of the customer service ticket form
function handleTicketSubmit(event) {
  event.preventDefault();
  const subject = document.getElementById('ticketSubject').value.trim();
  const description = document.getElementById('ticketDescription').value.trim();
  if (subject) {
    appendRow('ticketTable', [subject, description]);
    event.target.reset();
    updateAnalytics();
  }
}

// Update the analytics summary. Counts the number of entries in each table and
// displays the summary if an element with id 'analytics' exists.
function updateAnalytics() {
  const summaryElement = document.getElementById('analytics');
  if (!summaryElement) return;
  const counts = {
    contacts: countRows('contactTable'),
    cartItems: countRows('cartTable'),
    financeEntries: countRows('financeTable'),
    tasks: countRows('taskTable'),
    campaigns: countRows('campaignTable'),
    services: countRows('serviceTable'),
    quotes: countRows('quoteTable'),
    inventoryItems: countRows('inventoryTable'),
    tickets: countRows('ticketTable')
  };
  summaryElement.innerHTML = `Summary: ${counts.contacts} contacts, ${counts.cartItems} POS items, ${counts.financeEntries} finance records, ${counts.tasks} tasks, ${counts.campaigns} campaigns, ${counts.services} service requests, ${counts.quotes} quotes, ${counts.inventoryItems} inventory items, ${counts.tickets} tickets.`;
}

// Helper to count the number of data rows in a table (excluding header)
function countRows(tableId) {
  const table = document.getElementById(tableId);
  if (table && table.getElementsByTagName('tbody')[0]) {
    return table.getElementsByTagName('tbody')[0].rows.length;
  }
  return 0;
}