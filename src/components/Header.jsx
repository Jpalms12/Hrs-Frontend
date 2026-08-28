import { useEffect, useRef, useState } from "react";
import { FaBell, FaSignOutAlt, FaUserCircle, FaCog, FaMoon, FaSun, FaHistory, FaEye, FaEdit } from "react-icons/fa";

export default function Header({ user, onLogout, onUserUpdate, isDarkMode, onToggleTheme }) {
  const [showNotifications, setShowNotifications] = useState(false);
  const [showProfile, setShowProfile] = useState(false);
  const [hasUnread, setHasUnread] = useState(true);
  const [isEditingProfile, setIsEditingProfile] = useState(false);
  const [profileView, setProfileView] = useState(null);
  const [profileForm, setProfileForm] = useState({
    name: user?.name || "Administrator",
    email: user?.email || "admin@example.com",
  });
  const headerActionsRef = useRef(null);

  useEffect(() => {
    const handleOutsideClick = (event) => {
      if (!headerActionsRef.current?.contains(event.target)) {
        setShowNotifications(false);
        setShowProfile(false);
        setIsEditingProfile(false);
        setProfileView(null);
      }
    };

    const handleEscape = (event) => {
      if (event.key === "Escape") {
        setShowNotifications(false);
        setShowProfile(false);
        setIsEditingProfile(false);
        setProfileView(null);
      }
    };

    document.addEventListener("mousedown", handleOutsideClick);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  const toggleNotifications = () => {
    setShowNotifications((open) => !open);
    setShowProfile(false);
  };

  const toggleProfile = () => {
    setShowProfile((open) => !open);
    setShowNotifications(false);
    setIsEditingProfile(false);
  };

  const handleLogout = () => {
    setShowProfile(false);
    onLogout();
  };

  const openProfileView = (view) => {
    setProfileView(view);
    setShowProfile(false);
  };

  const startEditingProfile = () => {
    setProfileForm({
      name: user?.name || "Administrator",
      email: user?.email || "admin@example.com",
    });
    setIsEditingProfile(true);
  };

  const saveProfile = (event) => {
    event.preventDefault();
    onUserUpdate({ ...user, ...profileForm });
    setIsEditingProfile(false);
  };

  return (
    <header className="bg-white shadow px-8 py-5 flex justify-between items-center">
      <div>
        <h2 className="text-3xl font-bold text-gray-700">HR Dashboard</h2>
        <p className="text-gray-500">Welcome back, {user?.name || "Administrator"}</p>
      </div>

      <div ref={headerActionsRef} className="flex items-center gap-5">
        <div className="relative">
          <button
            type="button"
            onClick={toggleNotifications}
            aria-label="Notifications"
            aria-expanded={showNotifications}
            className="relative rounded-full p-2 text-gray-600 transition hover:bg-slate-100 hover:text-slate-900"
            title="Notifications"
          >
          <FaBell size={22} className="text-gray-600" />
            {hasUnread && <span className="absolute right-0 top-0 min-w-4 rounded-full bg-red-600 px-1 text-center text-[10px] font-bold leading-4 text-white">3</span>}
          </button>

          {showNotifications && <div className="absolute right-0 top-12 z-20 w-80 overflow-hidden rounded-lg border border-slate-200 bg-white shadow-xl">
            <div className="flex items-center justify-between border-b border-slate-200 px-4 py-3">
              <h3 className="font-semibold text-slate-800">Notifications</h3>
              <button type="button" onClick={() => setHasUnread(false)} className="text-xs text-blue-600 hover:text-blue-800">Mark all read</button>
            </div>
            <div className="divide-y divide-slate-100">
              <p className="px-4 py-3 text-sm text-slate-600">Payroll reports are ready to review.</p>
              <p className="px-4 py-3 text-sm text-slate-600">Two leave requests need your approval.</p>
              <p className="px-4 py-3 text-sm text-slate-600">A new employee joined the team.</p>
            </div>
          </div>}
        </div>

        <div className="relative">
          <button
            type="button"
            onClick={toggleProfile}
            aria-label="Open profile menu"
            aria-expanded={showProfile}
            className="rounded-full transition hover:ring-2 hover:ring-blue-400"
          >
            <img src="https://i.pravatar.cc/100" alt="User profile" className="h-12 w-12 rounded-full border border-slate-300" />
          </button>

          {showProfile && <div className={`absolute right-0 top-14 z-20 overflow-hidden rounded-lg border border-slate-200 bg-white shadow-xl ${isEditingProfile ? "w-72" : "w-56"}`}>
            <div className="border-b border-slate-200 px-4 py-3">
              <div className="flex items-center gap-2 text-sm font-semibold text-slate-800"><FaUserCircle className="text-slate-500" />{user?.name || "Administrator"}</div>
              <p className="mt-1 truncate text-xs text-slate-500">{user?.email || "admin@example.com"}</p>
            </div>
            {isEditingProfile ? <form onSubmit={saveProfile} className="space-y-3 p-4">
              <label className="block text-xs font-semibold text-slate-600">Name<input value={profileForm.name} onChange={(event) => setProfileForm({ ...profileForm, name: event.target.value })} className="mt-1 w-full rounded border border-slate-300 px-2 py-2 text-sm font-normal text-slate-800 outline-none focus:border-blue-500" required /></label>
              <label className="block text-xs font-semibold text-slate-600">Email<input type="email" value={profileForm.email} onChange={(event) => setProfileForm({ ...profileForm, email: event.target.value })} className="mt-1 w-full rounded border border-slate-300 px-2 py-2 text-sm font-normal text-slate-800 outline-none focus:border-blue-500" required /></label>
              <div className="flex gap-2 pt-1"><button type="submit" className="flex-1 rounded bg-blue-600 px-3 py-2 text-sm font-semibold text-white hover:bg-blue-700">Save</button><button type="button" onClick={() => setIsEditingProfile(false)} className="flex-1 rounded border border-slate-300 px-3 py-2 text-sm text-slate-700 hover:bg-slate-100">Cancel</button></div>
            </form> : <>
              <button type="button" onClick={() => openProfileView("view")} className="flex w-full items-center gap-2 px-4 py-2 text-left text-sm text-slate-700 transition hover:bg-slate-100"><FaEye />View profile</button>
              <button type="button" onClick={startEditingProfile} className="flex w-full items-center gap-2 px-4 py-2 text-left text-sm text-slate-700 transition hover:bg-slate-100"><FaEdit />Edit profile</button>
              <button type="button" onClick={() => openProfileView("activity")} className="flex w-full items-center gap-2 px-4 py-2 text-left text-sm text-slate-700 transition hover:bg-slate-100"><FaHistory />Activity</button>
              <button type="button" onClick={() => openProfileView("settings")} className="flex w-full items-center gap-2 px-4 py-2 text-left text-sm text-slate-700 transition hover:bg-slate-100"><FaCog />Settings</button>
              <button type="button" onClick={onToggleTheme} className="flex w-full items-center gap-2 px-4 py-2 text-left text-sm text-slate-700 transition hover:bg-slate-100">{isDarkMode ? <FaSun /> : <FaMoon />}{isDarkMode ? "Light theme" : "Dark theme"}</button>
              <button type="button" onClick={handleLogout} className="flex w-full items-center gap-2 border-t border-slate-200 px-4 py-3 text-left text-sm text-slate-700 transition hover:bg-slate-100"><FaSignOutAlt />Logout</button>
            </>}
          </div>}
        </div>
      </div>

      {profileView && <div className="fixed inset-0 z-30 flex items-center justify-center bg-slate-950/40 p-4" role="dialog" aria-modal="true">
        <div className="w-full max-w-md rounded-xl bg-white p-6 text-slate-800 shadow-2xl">
          <div className="mb-5 flex items-center justify-between">
            <h3 className="text-xl font-bold">{profileView === "view" ? "Your profile" : profileView === "edit" ? "Edit profile" : profileView === "settings" ? "Settings" : "Recent activity"}</h3>
            <button type="button" onClick={() => setProfileView(null)} className="text-2xl leading-none text-slate-400 hover:text-slate-700" aria-label="Close">&times;</button>
          </div>
          {profileView === "view" && <div className="space-y-3 text-sm"><div className="flex items-center gap-3"><img src="https://i.pravatar.cc/100" alt="User profile" className="h-16 w-16 rounded-full border" /><div><p className="font-semibold">{user?.name}</p><p className="text-slate-500">{user?.role || "Administrator"}</p></div></div><p><strong>Email:</strong> {user?.email}</p></div>}
          {profileView === "edit" && <form onSubmit={saveProfile} className="space-y-4"><label className="block text-sm font-medium">Name<input value={profileForm.name} onChange={(event) => setProfileForm({ ...profileForm, name: event.target.value })} className="mt-1 w-full rounded border border-slate-300 px-3 py-2" required /></label><label className="block text-sm font-medium">Email<input type="email" value={profileForm.email} onChange={(event) => setProfileForm({ ...profileForm, email: event.target.value })} className="mt-1 w-full rounded border border-slate-300 px-3 py-2" required /></label><button type="submit" className="rounded bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700">Save changes</button></form>}
          {profileView === "settings" && <div className="space-y-4 text-sm"><p className="text-slate-600">Manage your dashboard preferences.</p><button type="button" onClick={onToggleTheme} className="flex w-full items-center justify-between rounded border border-slate-200 px-3 py-3 hover:bg-slate-50">Theme <span>{isDarkMode ? "Dark" : "Light"}</span></button></div>}
          {profileView === "activity" && <div className="space-y-3 text-sm text-slate-600"><p>Reviewed payroll reports</p><p>Approved two leave requests</p><p>Signed in to the HR dashboard</p></div>}
        </div>
      </div>}
    </header>
  );
}