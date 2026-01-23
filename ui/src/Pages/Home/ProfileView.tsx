import React, { useEffect, useState } from "react";
import {
  FaUser,
  FaEnvelope,
  FaCalendarAlt,
  FaVenusMars,
  FaAt,
  FaEdit,
  FaSave,
  FaTimes,
} from "react-icons/fa";
import { getUserProfile, updateUserProfile } from "./user";
import WaveLoader from "../../components/Loader";
import { toast } from "sonner";
import formatDateForInput from "../../utils/formatDate";

const ProfileView: React.FC = () => {
  const [userData, setUserData] = useState<any>({});
  const [formData, setFormData] = useState<any>({});
  const [loading, setLoading] = useState(false);
  const [editing, setEditing] = useState(false);

  const loadUserData = async () => {
    setLoading(true);
    const result = await getUserProfile();
    if (result.success && result.data) {
      setUserData(result.data.data);
      setFormData(result.data.data);
    }
    setLoading(false);
  };

  useEffect(() => {
    loadUserData();
  }, []);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>,
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSave = async () => {
    setLoading(true);
    const res = await updateUserProfile({
      firstName: formData.firstName,
      lastName: formData.lastName,
      gender: formData.gender,
      dob: formData.dob,
    });

    setLoading(false);

    if (!res.success) {
      toast.error((res as any)?.message || "❌ Update failed");
      return;
    }

    toast.success("✅ Profile updated");
    setEditing(false);
    loadUserData();
  };

  return (
    <div className="max-w-5xl relative mx-auto space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-[rgb(var(--color-text))]">
            Profile
          </h1>
          <p className="text-[rgb(var(--color-muted))] mt-1">
            Manage your personal information
          </p>
        </div>

        {!editing ? (
          <button
            onClick={() => setEditing(true)}
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-[rgb(var(--color-accent))]/10 text-[rgb(var(--color-accent))]"
          >
            <FaEdit /> Edit Profile
          </button>
        ) : (
          <div className="flex gap-2">
            <button
              onClick={handleSave}
              className="flex items-center gap-2 px-4 py-2 rounded-xl bg-[rgb(var(--color-accent))] text-[rgb(var(--color-text))]"
            >
              <FaSave /> Save
            </button>
            <button
              onClick={() => {
                setEditing(false);
                setFormData(userData);
              }}
              className="flex items-center gap-2 px-4 py-2 rounded-xl border border-[rgb(var(--color-muted))] cursor-pointer text-[rgb(var(--color-muted))]"
            >
              <FaTimes /> Cancel
            </button>
          </div>
        )}
      </div>

      {/* Profile Card */}
      <div className="bg-[rgb(var(--color-surface))] border border-[rgb(var(--color-border))] rounded-2xl p-6 flex items-center gap-6">
        <div className="w-20 h-20 rounded-full bg-[rgb(var(--color-accent))]/20 flex items-center justify-center text-3xl font-bold text-[rgb(var(--color-accent))]">
          {userData.firstName?.[0] || "U"}
        </div>

        <div>
          <h2 className="text-xl font-semibold text-[rgb(var(--color-text))]">
            {userData.firstName} {userData.lastName}
          </h2>
          <p className="text-[rgb(var(--color-muted))]">@{userData.username}</p>
          <p className="text-sm text-[rgb(var(--color-muted))] mt-1">
            {userData.email}
          </p>
        </div>
      </div>

      {/* Editable Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card title="Personal Information">
          <EditableRow
            icon={<FaUser />}
            label="First Name"
            name="firstName"
            value={formData.firstName}
            editing={editing}
            onChange={handleChange}
          />
          <EditableRow
            icon={<FaUser />}
            label="Last Name"
            name="lastName"
            value={formData.lastName}
            editing={editing}
            onChange={handleChange}
          />
          <EditableSelect
            icon={<FaVenusMars />}
            label="Gender"
            name="gender"
            value={formData.gender}
            editing={editing}
            onChange={handleChange}
          />
          <EditableRow
            icon={<FaCalendarAlt />}
            label="Date of Birth"
            name="dob"
            value={formatDateForInput(formData.dob)}
            editing={editing}
            onChange={handleChange}
            type="date"
          />
        </Card>

        <Card title="Account Information">
          <InfoRow icon={<FaEnvelope />} label="Email" value={userData.email} />
          <InfoRow icon={<FaAt />} label="Username" value={userData.username} />
        </Card>
      </div>

      {loading && (
        <div className="absolute inset-0 flex items-center justify-center bg-black/10 rounded-2xl">
          <WaveLoader size="lg" />
        </div>
      )}
    </div>
  );
};

export default ProfileView;

const Card = ({ title, children }: any) => (
  <div className="bg-[rgb(var(--color-surface))] border border-[rgb(var(--color-border))] rounded-2xl p-6">
    <h3 className="font-semibold text-[rgb(var(--color-text))] mb-4">
      {title}
    </h3>
    <div className="space-y-4">{children}</div>
  </div>
);

const EditableRow = ({
  icon,
  label,
  editing,
  value,
  name,
  onChange,
  type = "text",
}: any) => (
  <div className="flex items-center gap-4">
    <IconBox>{icon}</IconBox>
    <div className="flex-1">
      <p className="text-sm text-[rgb(var(--color-muted))]">{label}</p>
      {editing ? (
        <input
          type={type}
          name={name}
          value={value || ""}
          onChange={onChange}
          className="w-full mt-1 text-[rgb(var(--color-text))] px-3 py-2 rounded-lg bg-[rgb(var(--color-bg))] border border-[rgb(var(--color-border))]"
        />
      ) : (
        <p className="font-medium text-[rgb(var(--color-text))]">{value}</p>
      )}
    </div>
  </div>
);

const EditableSelect = ({
  icon,
  label,
  editing,
  value,
  name,
  onChange,
}: any) => (
  <div className="flex items-center gap-4">
    <IconBox>{icon}</IconBox>
    <div className="flex-1">
      <p className="text-sm text-[rgb(var(--color-muted))]">{label}</p>
      {editing ? (
        <select
          name={name}
          value={value || ""}
          onChange={onChange}
          className="w-full mt-1 px-3 py-2 rounded-lg bg-[rgb(var(--color-bg))] border border-[rgb(var(--color-border))]"
        >
          <option value="male">Male</option>
          <option value="female">Female</option>
          <option value="other">Other</option>
        </select>
      ) : (
        <p className="font-medium text-[rgb(var(--color-text))]">{value}</p>
      )}
    </div>
  </div>
);

const IconBox = ({ children }: any) => (
  <div className="w-10 h-10 rounded-lg bg-[rgb(var(--color-accent))]/10 flex items-center justify-center text-[rgb(var(--color-accent))]">
    {children}
  </div>
);

interface InfoRowProps {
  icon: React.ReactNode;
  label: string;
  value?: string;
}

const InfoRow: React.FC<InfoRowProps> = ({ icon, label, value }) => {
  return (
    <div className="flex items-center gap-4">
      {/* Icon */}
      <div
        className="
          w-10 h-10 rounded-lg
          bg-[rgb(var(--color-accent))]/10
          flex items-center justify-center
          text-[rgb(var(--color-accent))]
        "
      >
        {icon}
      </div>

      {/* Text */}
      <div className="flex-1">
        <p className="text-sm text-[rgb(var(--color-muted))]">{label}</p>
        <p className="font-medium text-[rgb(var(--color-text))]">
          {value || "—"}
        </p>
      </div>
    </div>
  );
};
