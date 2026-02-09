import React, { useState, useEffect } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';

function App() {
  const initialCharges = [
    { charge_id: "chg_001", charge_amount: 120.00, paid_amount: 0.00, student_id: "stu_101", date_charged: "2025-01-05" },
    { charge_id: "chg_002", charge_amount: 80.50, paid_amount: 80.50, student_id: "stu_102", date_charged: "2025-01-07" },
    { charge_id: "chg_003", charge_amount: 150.00, paid_amount: 50.00, student_id: "stu_101", date_charged: "2025-01-12" },
    { charge_id: "chg_004", charge_amount: 95.00, paid_amount: 0.00, student_id: "stu_103", date_charged: "2025-01-15" },
    { charge_id: "chg_005", charge_amount: 200.00, paid_amount: 200.00, student_id: "stu_104", date_charged: "2025-01-20" }
  ];

  const [charges, setCharges] = useState([]);
  const [editingCharge, setEditingCharge] = useState(null);
  const [form, setForm] = useState({
    charge_id: '',
    charge_amount: '',
    paid_amount: '',
    student_id: '',
    date_charged: ''
  });
  const [showForm, setShowForm] = useState(false);
  const [deleteConfirm, setDeleteConfirm] = useState(null);
  const [message, setMessage] = useState({ text: '', type: '' });
  const [selectedCharge, setSelectedCharge] = useState(null); // Track selected row

  useEffect(() => {
    setCharges(initialCharges);

    const maxId = Math.max(0, ...initialCharges.map(c => parseInt(c.charge_id.split('_')[1] || 0)));
    setForm(prev => ({ ...prev, charge_id: `chg_${(maxId + 1).toString().padStart(3, '0')}` }));
  }, []);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  const validateForm = () => {
    if (!form.student_id.trim()) {
      setMessage({ text: 'Student ID is required', type: 'danger' });
      return false;
    }
    if (!form.charge_amount || parseFloat(form.charge_amount) <= 0) {
      setMessage({ text: 'Charge amount must be greater than 0', type: 'danger' });
      return false;
    }
    if (!form.paid_amount || parseFloat(form.paid_amount) < 0) {
      setMessage({ text: 'Paid amount cannot be negative', type: 'danger' });
      return false;
    }
    if (parseFloat(form.paid_amount) > parseFloat(form.charge_amount)) {
      setMessage({ text: 'Paid amount cannot exceed charge amount', type: 'danger' });
      return false;
    }
    if (!form.date_charged) {
      setMessage({ text: 'Date charged is required', type: 'danger' });
      return false;
    }
    return true;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    const newCharge = {
      charge_id: form.charge_id,
      charge_amount: parseFloat(form.charge_amount),
      paid_amount: parseFloat(form.paid_amount),
      student_id: form.student_id.trim(),
      date_charged: form.date_charged
    };

    if (editingCharge) {
      setCharges(charges.map(c => c.charge_id === editingCharge.charge_id ? newCharge : c));
      setMessage({ text: 'Charge updated successfully!', type: 'success' });
    } else {
      // Add new charge
      setCharges([...charges, newCharge]);
      setMessage({ text: 'Charge added successfully!', type: 'success' });
    }

    setForm({
      charge_id: `chg_${(parseInt(form.charge_id.split('_')[1]) + 1).toString().padStart(3, '0')}`,
      charge_amount: '',
      paid_amount: '0',
      student_id: '',
      date_charged: new Date().toISOString().split('T')[0]
    });
    setShowForm(false);
    setEditingCharge(null);
    setSelectedCharge(null); 
    setTimeout(() => setMessage({ text: '', type: '' }), 3000);
  };

  const handleEdit = (charge) => {
    setEditingCharge(charge);
    setForm({
      charge_id: charge.charge_id,
      charge_amount: charge.charge_amount.toString(),
      paid_amount: charge.paid_amount.toString(),
      student_id: charge.student_id,
      date_charged: charge.date_charged
    });
    setShowForm(true);
  };

  const handleCancel = () => {
    setShowForm(false);
    setEditingCharge(null);
    setForm({
      charge_id: `chg_${(parseInt(form.charge_id.split('_')[1]) + 1).toString().padStart(3, '0')}`,
      charge_amount: '',
      paid_amount: '0',
      student_id: '',
      date_charged: new Date().toISOString().split('T')[0]
    });
    setMessage({ text: '', type: '' });
  };

  const handleDeleteClick = (charge) => {
    setDeleteConfirm(charge);
  };

  const handleDeleteConfirm = () => {
    if (deleteConfirm) {
      setCharges(charges.filter(c => c.charge_id !== deleteConfirm.charge_id));
      setMessage({ text: 'Charge deleted successfully!', type: 'success' });
      setDeleteConfirm(null);
      setSelectedCharge(null);
      setTimeout(() => setMessage({ text: '', type: '' }), 3000);
    }
  };

  const handleDeleteCancel = () => {
    setDeleteConfirm(null);
  };

  const getOutstanding = (charge) => {
    return charge.charge_amount - charge.paid_amount;
  };

  const handleRowClick = (charge) => {
    if (selectedCharge && selectedCharge.charge_id === charge.charge_id) {
      setSelectedCharge(null);
    } else {
      setSelectedCharge(charge);
    }
  };

  const closeDetailView = () => {
    setSelectedCharge(null);
  };

  return (
    <div style={{
      background: 'linear-gradient(135deg, #2c3e50 0%, #34495e 100%)',
      minHeight: '100vh',
      padding: '20px'
    }}>
      <div className="container">
        
        {/* Professional Header */}
        <div className="text-center mb-4 p-4 rounded-3 shadow-sm" 
             style={{
               background: 'rgba(255, 255, 255, 0.95)',
               backdropFilter: 'blur(10px)',
               border: '1px solid rgba(102, 126, 234, 0.3)'
             }}>
          <div className="d-flex align-items-center justify-content-center mb-2">
            <div>
              <h1 className="text-dark mb-1" style={{fontWeight: 'bold', fontSize: '2.5rem'}}>Supersharkz</h1>
            </div>
          </div>
          <p className="text-muted mb-0">Swim School Charge Management Subsystem</p>
        </div>

        {/* Success/Error Messages */}
        {message.text && (
          <div className={`alert alert-${message.type} alert-dismissible fade show rounded-3`} role="alert">
            {message.text}
            <button type="button" className="btn-close" onClick={() => setMessage({ text: '', type: '' })}></button>
          </div>
        )}

        {/* Add Charge Button */}
        {!showForm && (
          <div className="d-flex justify-content-center mb-4">
            <button 
              className="btn btn-primary btn-lg px-4 py-2 rounded-2 shadow-sm"
              style={{
                background: 'linear-gradient(45deg, #667eea, #764ba2)',
                border: 'none',
                fontWeight: 'bold'
              }}
              onClick={() => setShowForm(true)}
            >
              <i className="fas fa-plus me-2"></i>+ Add New Charge
            </button>
          </div>
        )}

        {/* Charge Form (Add/Edit) */}
        {showForm && (
          <div className="card mb-4 rounded-2 shadow-sm" 
               style={{
                 background: 'rgba(255, 255, 255, 0.95)',
                 backdropFilter: 'blur(10px)',
                 border: '1px solid rgba(102, 126, 234, 0.3)'
               }}>
            <div className="card-header" 
                 style={{
                   background: 'linear-gradient(45deg, #667eea, #764ba2)',
                   color: 'white',
                   borderTopLeftRadius: 'inherit',
                   borderTopRightRadius: 'inherit'
                 }}>
              <h5 className="mb-0">
                <i className="fas fa-edit me-2"></i>
                {editingCharge ? 'Edit Charge Record' : 'Add New Charge'}
              </h5>
            </div>
            <div className="card-body">
              <form onSubmit={handleSubmit}>
                <div className="row mb-3">
                  <div className="col-md-6">
                    <label className="form-label fw-bold">Charge ID</label>
                    <input
                      type="text"
                      className="form-control rounded-2"
                      name="charge_id"
                      value={form.charge_id}
                      readOnly
                      style={{border: '2px solid #667eea'}}
                    />
                  </div>
                  <div className="col-md-6">
                    <label className="form-label fw-bold">Student ID *</label>
                    <input
                      type="text"
                      className="form-control rounded-2"
                      name="student_id"
                      value={form.student_id}
                      onChange={handleInputChange}
                      required
                      style={{border: '2px solid #667eea'}}
                    />
                  </div>
                </div>

                <div className="row mb-3">
                  <div className="col-md-6">
                    <label className="form-label fw-bold">Charge Amount (RM) *</label>
                    <input
                      type="number"
                      className="form-control rounded-2"
                      name="charge_amount"
                      value={form.charge_amount}
                      onChange={handleInputChange}
                      min="0.01"
                      step="0.01"
                      required
                      style={{border: '2px solid #667eea'}}
                    />
                  </div>
                  <div className="col-md-6">
                    <label className="form-label fw-bold">Paid Amount (RM) *</label>
                    <input
                      type="number"
                      className="form-control rounded-2"
                      name="paid_amount"
                      value={form.paid_amount}
                      onChange={handleInputChange}
                      min="0"
                      step="0.01"
                      required
                      style={{border: '2px solid #667eea'}}
                    />
                  </div>
                </div>

                <div className="mb-3">
                  <label className="form-label fw-bold">Date Charged *</label>
                  <input
                    type="date"
                    className="form-control rounded-2"
                    name="date_charged"
                    value={form.date_charged}
                    onChange={handleInputChange}
                    required
                    style={{border: '2px solid #667eea'}}
                  />
                </div>

                <div className="d-flex gap-2 justify-content-center">
                  <button 
                    type="submit" 
                    className="btn btn-success btn-lg px-4 rounded-2 shadow-sm"
                    style={{
                      background: 'linear-gradient(45deg, #28a745, #20c997)',
                      border: 'none',
                      fontWeight: 'bold'
                    }}
                  >
                    <i className="fas fa-save me-2"></i>
                    {editingCharge ? 'Update Charge' : 'Add Charge'}
                  </button>
                  <button 
                    type="button" 
                    className="btn btn-secondary btn-lg px-4 rounded-2 shadow-sm"
                    onClick={handleCancel}
                    style={{
                      background: 'linear-gradient(45deg, #6c757d, #adb5bd)',
                      border: 'none',
                      fontWeight: 'bold'
                    }}
                  >
                    <i className="fas fa-times me-2"></i>
                    Cancel
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* Charges Table */}
        <div className="card rounded-2 shadow-sm" 
             style={{
               background: 'rgba(255, 255, 255, 0.95)',
               backdropFilter: 'blur(10px)',
               border: '1px solid rgba(102, 126, 234, 0.3)'
             }}>
          <div className="card-header" 
               style={{
                 background: 'linear-gradient(45deg, #667eea, #764ba2)',
                 color: 'white',
                 borderTopLeftRadius: 'inherit',
                 borderTopRightRadius: 'inherit'
               }}>
            <h5 className="mb-0">
              <i className="fas fa-list me-2"></i>
              Charge Records Dashboard
            </h5>
          </div>
          <div className="card-body">
            {charges.length === 0 ? (
              <p className="text-muted text-center mb-0">No charges recorded in the system.</p>
            ) : (
              <div className="table-responsive">
                <table className="table table-hover">
                  <thead className="table-light">
                    <tr>
                      <th style={{background: 'linear-gradient(to bottom, #f8f9fa, #e9ecef)'}}>Charge ID</th>
                      <th style={{background: 'linear-gradient(to bottom, #f8f9fa, #e9ecef)'}}>Student ID</th>
                      <th style={{background: 'linear-gradient(to bottom, #f8f9fa, #e9ecef)'}}>Charge Amount (RM)</th>
                      <th style={{background: 'linear-gradient(to bottom, #f8f9fa, #e9ecef)'}}>Paid Amount (RM)</th>
                      <th style={{background: 'linear-gradient(to bottom, #f8f9fa, #e9ecef)'}}>Outstanding (RM)</th>
                      <th style={{background: 'linear-gradient(to bottom, #f8f9fa, #e9ecef)'}}>Date Charged</th>
                      <th style={{background: 'linear-gradient(to bottom, #f8f9fa, #e9ecef)'}}>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {charges.map((charge) => (
                      <React.Fragment key={charge.charge_id}>
                        <tr 
                          onClick={() => handleRowClick(charge)}
                          style={{ cursor: 'pointer' }}
                          className={selectedCharge && selectedCharge.charge_id === charge.charge_id ? 'table-primary' : ''}
                        >
                          <td><strong className="text-dark">{charge.charge_id}</strong></td>
                          <td className="text-dark">{charge.student_id}</td>
                          <td className="fw-bold text-primary">{charge.charge_amount.toFixed(2)}</td>
                          <td className="text-success">{charge.paid_amount.toFixed(2)}</td>
                          <td className={getOutstanding(charge) > 0 ? 'text-danger fw-bold' : 'text-success'}>
                            {getOutstanding(charge).toFixed(2)}
                          </td>
                          <td className="text-muted">{charge.date_charged}</td>
                          <td>
                            <div className="d-flex gap-2">
                              <button
                                className="btn btn-sm btn-outline-primary rounded-2"
                                onClick={(e) => {
                                  e.stopPropagation(); // Prevent row click event
                                  handleEdit(charge);
                                }}
                                style={{borderColor: '#667eea', color: '#667eea'}}
                              >
                                <i className="fas fa-edit me-1"></i>Edit
                              </button>
                              <button
                                className="btn btn-sm btn-outline-danger rounded-2"
                                onClick={(e) => {
                                  e.stopPropagation(); // Prevent row click event
                                  handleDeleteClick(charge);
                                }}
                                style={{borderColor: '#dc3545', color: '#dc3545'}}
                              >
                                <i className="fas fa-trash me-1"></i>Delete
                              </button>
                            </div>
                          </td>
                        </tr>
                        
                        {/* Detail View Row - Shows when row is clicked */}
                        {selectedCharge && selectedCharge.charge_id === charge.charge_id && (
                          <tr>
                            <td colSpan="7" className="bg-light p-3">
                              <div className="row">
                                <div className="col-md-6">
                                  <h6 className="text-primary mb-2">Charge Details</h6>
                                  <div className="row mb-2">
                                    <div className="col-4"><strong>Charge ID:</strong></div>
                                    <div className="col-8">{charge.charge_id}</div>
                                  </div>
                                  <div className="row mb-2">
                                    <div className="col-4"><strong>Student ID:</strong></div>
                                    <div className="col-8">{charge.student_id}</div>
                                  </div>
                                  <div className="row mb-2">
                                    <div className="col-4"><strong>Date Charged:</strong></div>
                                    <div className="col-8">{charge.date_charged}</div>
                                  </div>
                                </div>
                                <div className="col-md-6">
                                  <h6 className="text-primary mb-2">Financial Summary</h6>
                                  <div className="row mb-2">
                                    <div className="col-6"><strong>Charge Amount:</strong></div>
                                    <div className="col-6 text-end">RM {charge.charge_amount.toFixed(2)}</div>
                                  </div>
                                  <div className="row mb-2">
                                    <div className="col-6"><strong>Paid Amount:</strong></div>
                                    <div className="col-6 text-end">RM {charge.paid_amount.toFixed(2)}</div>
                                  </div>
                                  <div className="row mb-2">
                                    <div className="col-6"><strong>Outstanding:</strong></div>
                                    <div className={`col-6 text-end ${getOutstanding(charge) > 0 ? 'text-danger fw-bold' : 'text-success'}`}>
                                      RM {getOutstanding(charge).toFixed(2)}
                                    </div>
                                  </div>
                                </div>
                              </div>
                              <div className="text-end mt-2">
                                <button 
                                  className="btn btn-sm btn-outline-secondary rounded-2"
                                  onClick={closeDetailView}
                                >
                                  <i className="fas fa-times me-1"></i>Close Details
                                </button>
                              </div>
                            </td>
                          </tr>
                        )}
                      </React.Fragment>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>

        {/* Delete Confirmation Modal */}
        {deleteConfirm && (
          <div className="modal show d-block" tabIndex="-1" style={{backgroundColor: 'rgba(0,0,0,0.5)'}}>
            <div className="modal-dialog modal-dialog-centered">
              <div className="modal-content rounded-2 shadow-lg">
                <div className="modal-header" 
                     style={{
                       background: 'linear-gradient(45deg, #667eea, #764ba2)',
                       color: 'white',
                       borderTopLeftRadius: 'inherit',
                       borderTopRightRadius: 'inherit'
                     }}>
                  <h5 className="modal-title"><i className="fas fa-exclamation-triangle me-2"></i>Confirm Deletion</h5>
                  <button type="button" className="btn-close btn-close-white" onClick={handleDeleteCancel}></button>
                </div>
                <div className="modal-body">
                  <p className="text-center">Are you sure you want to permanently delete this charge record?</p>
                  <div className="alert alert-warning rounded-2">
                    <div className="text-center">
                      <strong>Charge ID:</strong> {deleteConfirm.charge_id}<br />
                      <strong>Student:</strong> {deleteConfirm.student_id}<br />
                      <strong>Amount:</strong> RM {deleteConfirm.charge_amount.toFixed(2)}
                    </div>
                  </div>
                  <p className="text-center text-danger fw-bold mb-0">This action cannot be undone.</p>
                </div>
                <div className="modal-footer justify-content-center">
                  <button 
                    type="button" 
                    className="btn btn-secondary btn-lg px-4 rounded-2 me-2"
                    onClick={handleDeleteCancel}
                    style={{
                      background: 'linear-gradient(45deg, #6c757d, #adb5bd)',
                      border: 'none',
                      fontWeight: 'bold'
                    }}
                  >
                    <i className="fas fa-times me-2"></i>Cancel
                  </button>
                  <button 
                    type="button" 
                    className="btn btn-danger btn-lg px-4 rounded-2"
                    onClick={handleDeleteConfirm}
                    style={{
                      background: 'linear-gradient(45deg, #dc3545, #c82333)',
                      border: 'none',
                      fontWeight: 'bold'
                    }}
                  >
                    <i className="fas fa-trash me-2"></i>Delete Permanently
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;