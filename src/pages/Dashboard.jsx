import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import './Dashboard.css';

const Dashboard = () => {
  const [activeTab, setActiveTab] = useState('profile');
  const [activePage, setActivePage] = useState('dashboard');
  const [profileData, setProfileData] = useState({});
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [supportItems, setSupportItems] = useState([
    {
      question: "How do I file my income tax return?",
      answer: "You can file your income tax return through the iTax platform. Log in to your account, navigate to the 'Returns' section, select the appropriate return form, fill in the required information, validate, and submit. You will receive an acknowledgment receipt upon successful submission.",
      active: false
    },
    {
      question: "What documents do I need to file my return?",
      answer: "You will need your KRA PIN, records of income from all sources, details of allowable deductions (such as NHIF, NSSF, mortgage interest), records of any tax withheld, and your previous year's return for reference.",
      active: false
    },
    {
      question: "When is the deadline for filing returns?",
      answer: "The deadline for filing individual income tax returns is 30th June each year. However, different taxes have different filing deadlines. Please check the compliance calendar on your iTax dashboard for specific dates.",
      active: false
    },
    {
      question: "What payment methods are accepted?",
      answer: "KRA accepts payments through various methods including debit/credit cards, mobile money (M-Pesa, Airtel Money), bank transfers, and at appointed bank branches. You can make payments through the iTax platform after generating a payment registration number.",
      active: false
    },
    {
      question: "How long does it take for payments to reflect?",
      answer: "Most electronic payments reflect within 24-48 hours. M-Pesa payments are typically reflected within a few hours. If your payment hasn't reflected after 48 hours, please contact our support team with your payment details.",
      active: false
    }
  ]);

  const { currentUser, userProfile, updateUserProfile } = useAuth();

  // Sample data for the dashboard
  const dashboardData = {
    taxOverview: {
      totalPaid: 42150,
      pendingPayments: 0,
      complianceStatus: 'Compliant',
    },
    recentFiling: {
      type: 'Income Tax Return',
      period: 'Jan - Jun 2023',
      status: 'Processed',
    },
    importantDates: {
      nextDeadline: '20 Jul 2023',
      daysRemaining: 12,
      lastFiling: '30 Jun 2023',
    },
  };

  const documents = [
    {
      name: 'Income Tax Return - Jan to Jun 2023',
      date: 'Submitted: 30 Jun 2023',
      type: 'pdf',
    },
    {
      name: 'Payment Receipt - ITX20230630',
      date: 'Paid: 15 Jun 2023',
      type: 'pdf',
    },
    {
      name: 'Tax Compliance Certificate',
      date: 'Valid until: 15 Jan 2024',
      type: 'certificate',
    },
    {
      name: 'PIN Registration Certificate',
      date: 'Issued: 10 Mar 2020',
      type: 'contract',
    },
  ];

  const notifications = [
    {
      title: 'Tax Return Processed',
      content:
        'Your income tax return for Jan-Jun 2023 has been successfully processed.',
      time: 'Today, 10:23 AM',
      unread: true,
    },
    {
      title: 'Upcoming Deadline',
      content: 'Reminder: VAT return for June 2023 is due on 20th July.',
      time: 'Yesterday, 3:45 PM',
      unread: false,
    },
    {
      title: 'Compliance Certificate',
      content: 'Your Tax Compliance Certificate is ready for download.',
      time: '2 days ago',
      unread: false,
    },
    {
      title: 'System Maintenance',
      content: 'The iTax system will be unavailable on Sunday, 9th July from 2:00 AM to 6:00 AM for maintenance.',
      time: '5 days ago',
      unread: false,
    },
    {
      title: 'New Tax Guide Available',
      content: 'Check out our updated guide on claiming deductions for small businesses.',
      time: '1 week ago',
      unread: false,
    }
  ];

  const reports = [
    {
      title: 'Annual Tax Summary',
      description: 'Comprehensive report of your tax activities for the year',
      year: '2023',
      generated: '5 Jul 2023'
    },
    {
      title: 'Payment History',
      description: 'Detailed record of all your tax payments',
      period: 'Jan 2020 - Present',
      generated: '1 Jul 2023'
    }
  ];

  const handleTabChange = (tab) => {
    setActiveTab(tab);
  };

  const handlePageChange = (page) => {
    setActivePage(page);
  };

  const handleProfileUpdate = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage('');

    try {
      await updateUserProfile(profileData);
      setMessage('Profile updated successfully!');
    } catch (error) {
      console.error('Profile update error:', error);
      setMessage('Failed to update profile. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setProfileData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const toggleSupportItem = (index) => {
    const updatedItems = [...supportItems];
    updatedItems[index].active = !updatedItems[index].active;
    setSupportItems(updatedItems);
  };

  return (
    <div className="dashboard-container">

      {/* Main Content */}
      <main className="container">
        {/* Page Navigation */}
        <div className="page-nav">
          <a
            href="#"
            className={activePage === 'dashboard' ? 'active' : ''}
            onClick={() => handlePageChange('dashboard')}
          >
            <i className="fas fa-th-large"></i> Dashboard
          </a>
          <a
            href="#"
            className={activePage === 'documents' ? 'active' : ''}
            onClick={() => handlePageChange('documents')}
          >
            <i className="fas fa-file-alt"></i> Documents
          </a>
          <a
            href="#"
            className={activePage === 'notifications' ? 'active' : ''}
            onClick={() => handlePageChange('notifications')}
          >
            <i className="fas fa-bell"></i> Notifications
          </a>
          <a
            href="#"
            className={activePage === 'support' ? 'active' : ''}
            onClick={() => handlePageChange('support')}
          >
            <i className="fas fa-headset"></i> Support
          </a>
          <a
            href="#"
            className={activePage === 'account' ? 'active' : ''}
            onClick={() => handlePageChange('account')}
          >
            <i className="fas fa-user"></i> Account
          </a>
        </div>

        {/* Dashboard Page */}
        {activePage === 'dashboard' && (
          <div className="screen-container active">
            <div className="screen-body">
              <h2 className="section-title">Taxpayer Dashboard</h2>

              <div className="card-grid">
                <div className="card">
                  <div className="card-header">
                    <i className="fas fa-receipt"></i> Tax Overview
                  </div>
                  <div className="card-body">
                    <p>View your tax status, payments, and filing history</p>
                    <div className="dashboard-stats">
                      <div className="stat-item">
                        <span>Total Paid (2023):</span>
                        <span className="stat-value">
                          KSh{' '}
                          {dashboardData.taxOverview.totalPaid.toLocaleString()}
                        </span>
                      </div>
                      <div className="stat-item">
                        <span>Pending Payments:</span>
                        <span className="stat-value">
                          KSh{' '}
                          {dashboardData.taxOverview.pendingPayments.toLocaleString()}
                        </span>
                      </div>
                      <div className="stat-item">
                        <span>Compliance Status:</span>
                        <span className="status-badge status-active">
                          {dashboardData.taxOverview.complianceStatus}
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="card-footer">
                    <a href="#" className="btn btn-outline">
                      View History
                    </a>
                    <a href="#" className="btn btn-primary">
                      Make Payment
                    </a>
                  </div>
                </div>

                <div className="card">
                  <div className="card-header">
                    <i className="fas fa-file-invoice"></i> Recent Filing
                  </div>
                  <div className="card-body">
                    <p>Your most recent tax filing submission</p>
                    <div className="dashboard-stats">
                      <div className="stat-item">
                        <span>Type:</span>
                        <span>{dashboardData.recentFiling.type}</span>
                      </div>
                      <div className="stat-item">
                        <span>Period:</span>
                        <span>{dashboardData.recentFiling.period}</span>
                      </div>
                      <div className="stat-item">
                        <span>Status:</span>
                        <span className="status-badge status-active">
                          {dashboardData.recentFiling.status}
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="card-footer">
                    <a href="#" className="btn btn-outline">
                      View Details
                    </a>
                    <a href="#" className="btn btn-primary">
                      File Return
                    </a>
                  </div>
                </div>

                <div className="card">
                  <div className="card-header">
                    <i className="fas fa-calendar-alt"></i> Important Dates
                  </div>
                  <div className="card-body">
                    <p>Upcoming deadlines and events</p>
                    <div className="dashboard-stats">
                      <div className="stat-item">
                        <span>Next Filing Deadline:</span>
                        <span>{dashboardData.importantDates.nextDeadline}</span>
                      </div>
                      <div className="stat-item">
                        <span>Days Remaining:</span>
                        <span className="stat-value">
                          {dashboardData.importantDates.daysRemaining} days
                        </span>
                      </div>
                      <div className="stat-item">
                        <span>Last Filing:</span>
                        <span>{dashboardData.importantDates.lastFiling}</span>
                      </div>
                    </div>
                  </div>
                  <div className="card-footer">
                    <a href="#" className="btn btn-outline">
                      View Calendar
                    </a>
                    <a href="#" className="btn btn-primary">
                      Set Reminder
                    </a>
                  </div>
                </div>
              </div>

              <h2 className="section-title">Quick Actions</h2>

              <div className="card-grid">
                <div className="card">
                  <div className="card-body" style={{ textAlign: 'center' }}>
                    <div className="quick-action-icon">
                      <i className="fas fa-file-import"></i>
                    </div>
                    <h3>File Return</h3>
                    <p>Submit your tax returns online</p>
                    <a href="#" className="btn btn-primary">
                      Start Filing
                    </a>
                  </div>
                </div>

                <div className="card">
                  <div className="card-body" style={{ textAlign: 'center' }}>
                    <div className="quick-action-icon">
                      <i className="fas fa-credit-card"></i>
                    </div>
                    <h3>Make Payment</h3>
                    <p>Pay your tax obligations</p>
                    <a href="#" className="btn btn-primary">
                      Pay Now
                    </a>
                  </div>
                </div>

                <div className="card">
                  <div className="card-body" style={{ textAlign: 'center' }}>
                    <div className="quick-action-icon">
                      <i className="fas fa-file-certificate"></i>
                    </div>
                    <h3>Certificates</h3>
                    <p>Download compliance certificates</p>
                    <a href="#" className="btn btn-primary">
                      View Certificates
                    </a>
                  </div>
                </div>

                <div className="card">
                  <div className="card-body" style={{ textAlign: 'center' }}>
                    <div className="quick-action-icon">
                      <i className="fas fa-question-circle"></i>
                    </div>
                    <h3>Get Help</h3>
                    <p>Find answers to your questions</p>
                    <a href="#" className="btn btn-primary">
                      Support Center
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Documents Page */}
        {activePage === 'documents' && (
          <div className="screen-container active">
            <div className="screen-body">
              <h2 className="section-title">Tax Documents</h2>

              <ul className="document-list">
                {documents.map((doc, index) => (
                  <li className="document-item" key={index}>
                    <div className="document-info">
                      <div className="document-icon">
                        <i className={`fas fa-file-${doc.type === 'pdf' ? 'pdf' : doc.type === 'certificate' ? 'certificate' : 'contract'}`}></i>
                      </div>
                      <div>
                        <div>{doc.name}</div>
                        <div className="document-date">{doc.date}</div>
                      </div>
                    </div>
                    <a href="#" className="btn btn-outline">
                      <i className="fas fa-download"></i> Download
                    </a>
                  </li>
                ))}
              </ul>

              <h2 className="section-title">Generated Reports</h2>

              <div className="card-grid">
                {reports.map((report, index) => (
                  <div className="card" key={index}>
                    <div className="card-header">
                      <i className={index === 0 ? "fas fa-chart-line" : "fas fa-money-bill-wave"}></i> {report.title}
                    </div>
                    <div className="card-body">
                      <p>{report.description}</p>
                      <div className="dashboard-stats">
                        <div className="stat-item">
                          <span>{index === 0 ? 'Year' : 'Period'}:</span>
                          <span>{index === 0 ? report.year : report.period}</span>
                        </div>
                        <div className="stat-item">
                          <span>Generated:</span>
                          <span>{report.generated}</span>
                        </div>
                      </div>
                    </div>
                    <div className="card-footer">
                      <a href="#" className="btn btn-outline">
                        <i className="fas fa-eye"></i> Preview
                      </a>
                      <a href="#" className="btn btn-primary">
                        <i className="fas fa-download"></i> Download
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Notifications Page */}
        {activePage === 'notifications' && (
          <div className="screen-container active">
            <div className="screen-body">
              <h2 className="section-title">Recent Notifications</h2>

              <ul className="notification-list">
                {notifications.map((notification, index) => (
                  <li className={`notification-item ${notification.unread ? 'unread' : ''}`} key={index}>
                    <div className="notification-icon">
                      <i className={
                        notification.title.includes('Processed') ? 'fas fa-check-circle' :
                        notification.title.includes('Deadline') ? 'fas fa-calendar-alt' :
                        notification.title.includes('Certificate') ? 'fas fa-file-certificate' :
                        notification.title.includes('Maintenance') ? 'fas fa-bullhorn' : 'fas fa-book'
                      }></i>
                    </div>
                    <div className="notification-content">
                      <div><strong>{notification.title}</strong> - {notification.content}</div>
                      <div className="notification-time">{notification.time}</div>
                    </div>
                  </li>
                ))}
              </ul>

              <div style={{textAlign: 'center', marginTop: '20px'}}>
                <a href="#" className="btn btn-outline">Load Older Notifications</a>
              </div>
            </div>
          </div>
        )}

        {/* Support Page */}
        {activePage === 'support' && (
          <div className="screen-container active">
            <div className="screen-body">
              <h2 className="section-title">Frequently Asked Questions</h2>

              <div className="support-category">
                <h3>Filing Questions</h3>

                {supportItems.slice(0, 3).map((item, index) => (
                  <div
                    className={`support-item ${item.active ? 'active' : ''}`}
                    key={index}
                    onClick={() => toggleSupportItem(index)}
                  >
                    <div className="support-question">
                      {item.question}
                      <i className={`fas fa-chevron-${item.active ? 'up' : 'down'}`}></i>
                    </div>
                    {item.active && (
                      <div className="support-answer">
                        {item.answer}
                      </div>
                    )}
                  </div>
                ))}
              </div>

              <div className="support-category">
                <h3>Payment Questions</h3>

                {supportItems.slice(3).map((item, index) => (
                  <div
                    className={`support-item ${item.active ? 'active' : ''}`}
                    key={index + 3}
                    onClick={() => toggleSupportItem(index + 3)}
                  >
                    <div className="support-question">
                      {item.question}
                      <i className={`fas fa-chevron-${item.active ? 'up' : 'down'}`}></i>
                    </div>
                    {item.active && (
                      <div className="support-answer">
                        {item.answer}
                      </div>
                    )}
                  </div>
                ))}
              </div>

              <h2 className="section-title">Contact Support</h2>

              <div className="card-grid">
                <div className="card">
                  <div className="card-body" style={{textAlign: 'center'}}>
                    <div className="quick-action-icon">
                      <i className="fas fa-phone"></i>
                    </div>
                    <h3>Call Us</h3>
                    <p>+254 20 4 999 999</p>
                    <p className="support-hours">Monday-Friday, 8:00 AM - 5:00 PM</p>
                  </div>
                </div>

                <div className="card">
                  <div className="card-body" style={{textAlign: 'center'}}>
                    <div className="quick-action-icon">
                      <i className="fas fa-envelope"></i>
                    </div>
                    <h3>Email Us</h3>
                    <p>support@kra.go.ke</p>
                    <p className="support-hours">Response within 24 hours</p>
                  </div>
                </div>

                <div className="card">
                  <div className="card-body" style={{textAlign: 'center'}}>
                    <div className="quick-action-icon">
                      <i className="fas fa-comments"></i>
                    </div>
                    <h3>Live Chat</h3>
                    <p>Available during business hours</p>
                    <a href="#" className="btn btn-primary">Start Chat</a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Account Page */}
        {activePage === 'account' && (
          <div className="screen-container active">
            <div className="screen-body">
              <div className="account-header">
                <div className="avatar">
                  <i className="fas fa-user"></i>
                </div>
                <div className="account-info">
                  <h2>{userProfile?.firstName} {userProfile?.lastName}</h2>
                  <p>{currentUser?.email}</p>
                  <p>KRA PIN: {userProfile?.kraPin || 'Not provided'}</p>
                  <p>User Type: {userProfile?.userType || 'Individual'}</p>
                </div>
              </div>

              <div className="stats-grid">
                <div className="stat-card">
                  <h3>3</h3>
                  <p>Pending Actions</p>
                </div>
                <div className="stat-card">
                  <h3>8</h3>
                  <p>Completed Filings</p>
                </div>
                <div className="stat-card">
                  <h3>KSh 42,150</h3>
                  <p>Total Payments</p>
                </div>
                <div className="stat-card">
                  <h3>100%</h3>
                  <p>Compliance Rate</p>
                </div>
              </div>

              <div className="tabs">
                <div
                  className={`tab ${activeTab === 'profile' ? 'active' : ''}`}
                  onClick={() => handleTabChange('profile')}
                >
                  Profile
                </div>
                <div
                  className={`tab ${activeTab === 'documents' ? 'active' : ''}`}
                  onClick={() => handleTabChange('documents')}
                >
                  Documents
                </div>
                <div
                  className={`tab ${activeTab === 'history' ? 'active' : ''}`}
                  onClick={() => handleTabChange('history')}
                >
                  History
                </div>
                <div
                  className={`tab ${activeTab === 'settings' ? 'active' : ''}`}
                  onClick={() => handleTabChange('settings')}
                >
                  Settings
                </div>
              </div>

              {/* Profile Tab */}
              {activeTab === 'profile' && (
                <div className="tab-content active">
                  {message && (
                    <div style={{
                      background: message.includes('success') ? '#c6f6d5' : '#fed7d7',
                      color: message.includes('success') ? '#276749' : '#c53030',
                      padding: '0.75rem',
                      borderRadius: '8px',
                      marginBottom: '1rem',
                      fontSize: '0.9rem',
                      textAlign: 'center'
                    }}>
                      {message}
                    </div>
                  )}

                  <div className="form-container" style={{ maxWidth: '100%' }}>
                    <form onSubmit={handleProfileUpdate}>
                      <div
                        style={{
                          display: 'grid',
                          gridTemplateColumns: '1fr 1fr',
                          gap: '1.5rem',
                        }}
                      >
                        <div className="form-group">
                          <label htmlFor="firstname">First Name</label>
                          <input
                            type="text"
                            id="firstname"
                            name="firstName"
                            value={profileData.firstName || userProfile?.firstName || ''}
                            onChange={handleInputChange}
                          />
                        </div>

                        <div className="form-group">
                          <label htmlFor="lastname">Last Name</label>
                          <input
                            type="text"
                            id="lastname"
                            name="lastName"
                            value={profileData.lastName || userProfile?.lastName || ''}
                            onChange={handleInputChange}
                          />
                        </div>
                      </div>

                      <div className="form-group">
                        <label htmlFor="email">Email Address</label>
                        <input
                          type="email"
                          id="email"
                          name="email"
                          value={profileData.email || currentUser?.email || ''}
                          onChange={handleInputChange}
                        />
                      </div>

                      <div className="form-group">
                        <label htmlFor="phone">Phone Number</label>
                        <input
                          type="tel"
                          id="phone"
                          name="phone"
                          value={profileData.phone || userProfile?.phone || ''}
                          onChange={handleInputChange}
                        />
                      </div>

                      <div className="form-group">
                        <label htmlFor="address">Address</label>
                        <input
                          type="text"
                          id="address"
                          name="address"
                          value={profileData.address || userProfile?.address || ''}
                          onChange={handleInputChange}
                        />
                      </div>

                      <div className="form-group">
                        <label htmlFor="kraPin">KRA PIN</label>
                        <input
                          type="text"
                          id="kraPin"
                          name="kraPin"
                          value={profileData.kraPin || userProfile?.kraPin || ''}
                          onChange={handleInputChange}
                          placeholder="Enter your KRA PIN"
                        />
                      </div>

                      <button type="submit" className="btn btn-primary" disabled={loading}>
                        <i className={loading ? "fas fa-spinner fa-spin" : "fas fa-save"}></i>
                        {loading ? 'Updating...' : 'Update Profile'}
                      </button>
                    </form>
                  </div>
                </div>
              )}

              {/* Documents Tab */}
              {activeTab === 'documents' && (
                <div className="tab-content active">
                  {documents.map((doc, index) => (
                    <div className="card" key={index}>
                      <div className="card-content">
                        <h3>{doc.name}</h3>
                        <p>{doc.date}</p>
                      </div>
                      <div className="card-footer">
                        <a href="#" className="read-more">
                          Download <i className="fas fa-download"></i>
                        </a>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* History Tab */}
              {activeTab === 'history' && (
                <div className="tab-content active">
                  <div className="card">
                    <div className="card-content">
                      <h3>Income Tax Return</h3>
                      <p>Filed on: 30 Jun 2023 | Status: Processed</p>
                    </div>
                  </div>

                  <div className="card">
                    <div className="card-content">
                      <h3>Payment Receipt</h3>
                      <p>Paid on: 15 Jun 2023 | Amount: KSh 15,200</p>
                    </div>
                    <div className="card-footer">
                      <a href="#" className="read-more">
                        View Details <i className="fas fa-arrow-right"></i>
                      </a>
                    </div>
                  </div>

                  <div className="card">
                    <div className="card-content">
                      <h3>PIN Update</h3>
                      <p>Requested on: 5 May 2023 | Status: Completed</p>
                    </div>
                  </div>
                </div>
              )}

              {/* Settings Tab */}
              {activeTab === 'settings' && (
                <div className="tab-content active">
                  <div className="form-container" style={{ maxWidth: '100%' }}>
                    <h3 style={{ marginTop: 0 }}>Account Settings</h3>

                    <div className="form-group">
                      <label>Email Notifications</label>
                      <div>
                        <label>
                          <input type="checkbox" defaultChecked /> Filing
                          reminders
                        </label>
                      </div>
                      <div>
                        <label>
                          <input type="checkbox" defaultChecked /> Payment
                          confirmations
                        </label>
                      </div>
                      <div>
                        <label>
                          <input type="checkbox" /> Newsletters
                        </label>
                      </div>
                    </div>

                    <div className="form-group">
                      <label htmlFor="language">Language Preference</label>
                      <select id="language">
                        <option>English</option>
                        <option>Kiswahili</option>
                      </select>
                    </div>

                    <div className="form-group">
                      <label>Security</label>
                      <div>
                        <a
                          href="#"
                          style={{
                            color: 'var(--kra-light-blue)',
                            textDecoration: 'none',
                          }}
                        >
                          Change Password
                        </a>
                      </div>
                      <div>
                        <a
                          href="#"
                          style={{
                            color: 'var(--kra-light-blue)',
                            textDecoration: 'none',
                          }}
                        >
                          Two-Factor Authentication
                        </a>
                      </div>
                    </div>

                    <button type="submit" className="btn btn-primary">
                      Save Settings
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer>
        <div className="container">
          <div className="footer-content">
            <div className="footer-section">
              <h3>About KRA</h3>
              <p>
                The Kenya Revenue Authority is the premier revenue collection
                agency in Kenya. Our mission is to efficiently collect revenue
                on behalf of the government.
              </p>
            </div>

            <div className="footer-section">
              <h3>Quick Links</h3>
              <ul className="footer-links">
                <li>
                  <a href="#">Home</a>
                </li>
                <li>
                  <a href="#">Services</a>
                </li>
                <li>
                  <a href="#">User Guides</a>
                </li>
                <li>
                  <a href="#">Blog</a>
                </li>
                <li>
                  <a href="#">Contact Us</a>
                </li>
              </ul>
            </div>

            <div className="footer-section">
              <h3>Contact Information</h3>
              <ul className="footer-links">
                <li>
                  <i className="fas fa-phone"></i> +254 20 4 999 999
                </li>
                <li>
                  <i className="fas fa-envelope"></i> info@kra.go.ke
                </li>
                <li>
                  <i className="fas fa-map-marker-alt"></i> Times Tower, Haile
                  Selassie Ave, Nairobi
                </li>
              </ul>
            </div>
          </div>

          <div className="copyright">
            &copy; 2023 Kenya Revenue Authority. All rights reserved.
          </div>
        </div>
      </footer>

      {/* Bottom Navigation (Mobile Only) */}
      <div className="bottom-nav">
        <div className="nav-items">
          <a
            href="#"
            className={`nav-item ${activePage === 'dashboard' ? 'active' : ''}`}
            onClick={() => handlePageChange('dashboard')}
          >
            <i className="fas fa-home"></i>
            <span>Home</span>
          </a>
          <a
            href="#"
            className={`nav-item ${activePage === 'documents' ? 'active' : ''}`}
            onClick={() => handlePageChange('documents')}
          >
            <i className="fas fa-file-alt"></i>
            <span>Documents</span>
          </a>
          <a
            href="#"
            className={`nav-item ${activePage === 'notifications' ? 'active' : ''}`}
            onClick={() => handlePageChange('notifications')}
          >
            <i className="fas fa-bell"></i>
            <span>Notifications</span>
          </a>
          <a
            href="#"
            className={`nav-item ${activePage === 'support' ? 'active' : ''}`}
            onClick={() => handlePageChange('support')}
          >
            <i className="fas fa-headset"></i>
            <span>Support</span>
          </a>
          <a
            href="#"
            className={`nav-item ${activePage === 'account' ? 'active' : ''}`}
            onClick={() => handlePageChange('account')}
          >
            <i className="fas fa-user"></i>
            <span>Account</span>
          </a>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;