function Navbar() {
  return (
    <div className="navbar">
      <input
        type="text"
        placeholder="Find influencers to collaborate with"
        className="search-bar"
      />

      <div className="nav-right">
        <button className="upgrade-btn">Upgrade</button>

        <button className="campaign-btn">
          + Create Campaign
        </button>

        <div className="profile-circle"></div>
      </div>
    </div>
  );
}

export default Navbar;