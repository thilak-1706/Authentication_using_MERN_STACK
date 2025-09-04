export default function Main() {
const handleLogout = () => {
  localStorage.removeItem('token');
  window.location.href = '/login';
}

  return (
    <div className='container py-5'>
        <nav className='d-flex justify-content-between align-items-center mb-4'>
            <h3 className='m-0'>Fakebook</h3>
            <button className='btn btn-outline-danger' onClick={handleLogout}>Logout</button>
        </nav>

        <div className='card shadow'>
            <div className='text-center'>
            <h4>Welcome User</h4>
            <p className='text-muted'>You are Logged in. The page is protected by your JWT.</p>
        </div>
        </div>

    </div>
  )
}
