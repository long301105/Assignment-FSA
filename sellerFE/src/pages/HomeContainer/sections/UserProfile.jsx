import { useEffect, useState } from "react";
import { getProfile } from "../../../api/UserService";
import "./UserProfile.css";
import Footer from "../../../components/Layout/Home/Footer";

const Profile = () => {
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const res = await getProfile();
        setProfile(res);
      } catch (err) {
        console.error("Get profile error", err);
      } finally {
        setLoading(false);
      }
    };
    fetchProfile();
  }, []);

  if (loading) return <div className="profile-loading">ĐANG TẢI...</div>;

  return (
    <>
      <div className="profile-page">
        {/* Dummy LEFT */}
        <div className="profile-side">
          <div className="account-card">
            <div className="avatar">
              <span>👤</span>
            </div>

            <div className="account-name">{profile?.username}</div>
            <div className="account-badge">Tài khoản thường</div>

            <div className="progress-box">
              <div className="progress-label">Hoàn thiện hồ sơ</div>
              <div className="progress-bar">
                <div className="progress-fill" style={{ width: "75%" }}></div>
              </div>
              <div className="progress-text">75% hoàn tất</div>
            </div>
          </div>
        </div>

        {/* MAIN */}
        <div className="profile-card">
          <h2 className="profile-title">Hồ sơ của tôi</h2>
          <p className="profile-subtitle">
            Quản lý thông tin hồ sơ để bảo mật tài khoản
          </p>

          <div className="profile-form">
            <ProfileRow label="Username" value={profile?.username} />
            <ProfileRow label="Họ và tên" value={profile?.fullname} />
            <ProfileRow label="Ngày sinh" value={profile?.birthdate} />
            <ProfileRow label="Số điện thoại" value={profile?.phone} />
          </div>

          <div className="profile-actions">
          </div>
        </div>

        {/* Dummy RIGHT */}
        <div className="profile-side">
          <div className="info-card">
            <h4>Bảo mật tài khoản</h4>
            <p>• Không chia sẻ mật khẩu</p>
            <p>• Kiểm tra thông tin cá nhân định kỳ</p>
            <p>• Bật xác thực 2 bước</p>
          </div>

          <div className="info-card muted">
            <h4>Hoạt động</h4>
            <p>Đăng nhập gần nhất:</p>
            <strong>Hôm nay</strong>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );

};

const ProfileRow = ({ label, value }) => (
  <div className="profile-row">
    <div className="profile-label">{label}</div>
    <input
      type="text"
      value={value || ""}
      readOnly
      className="profile-input"
    />
  </div>
);

export default Profile;
