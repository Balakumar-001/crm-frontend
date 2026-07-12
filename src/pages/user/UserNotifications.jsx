function UserNotifications() {
  return (
    <div className="container mt-4">

      <h1> Notifications</h1>

      <div className="card shadow p-4 mt-4">

        <div className="alert alert-success">
          Order #1001 delivered successfully.
        </div>

        <div className="alert alert-warning">
          Your subscription expires in 5 days.
        </div>

        <div className="alert alert-info">
          New offers are available for Premium users.
        </div>

      </div>

    </div>
  );
}

export default UserNotifications;