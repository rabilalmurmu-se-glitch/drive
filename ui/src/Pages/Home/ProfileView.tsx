import React from "react";
import {
  FaUser,
  FaEnvelope,
  FaCalendarAlt,
  FaVenusMars,
  FaAt,
} from "react-icons/fa";

const ProfileView: React.FC = () => {
  return (
    <div className="max-w-5xl mx-auto space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-semibold text-[rgb(var(--color-text))]">
          Profile
        </h1>
        <p className="text-[rgb(var(--color-muted))] mt-1">
          View your personal information
        </p>
      </div>

      {/* Profile Card */}
      <div
        className="
          bg-[rgb(var(--color-surface))]
          border border-[rgb(var(--color-border))]
          rounded-2xl p-6
          flex items-center gap-6
        "
      >
        {/* Avatar */}
        <div
          className="
            w-20 h-20 rounded-full
            bg-[rgb(var(--color-accent))]/20
            flex items-center justify-center
            text-3xl font-bold
            text-[rgb(var(--color-accent))]
          "
        >
          U
        </div>

        {/* Basic Info */}
        <div>
          <h2 className="text-xl font-semibold text-[rgb(var(--color-text))]">
            John Doe
          </h2>
          <p className="text-[rgb(var(--color-muted))]">@johndoe</p>
          <p className="text-sm text-[rgb(var(--color-muted))] mt-1">
            johndoe@email.com
          </p>
        </div>
      </div>

      {/* Details Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Personal Information */}
        <div
          className="
            bg-[rgb(var(--color-surface))]
            border border-[rgb(var(--color-border))]
            rounded-2xl p-6
          "
        >
          <h3 className="font-semibold text-[rgb(var(--color-text))] mb-4">
            Personal Information
          </h3>

          <div className="space-y-4">
            <InfoRow icon={<FaUser />} label="Full Name" value="John Doe" />
            <InfoRow icon={<FaVenusMars />} label="Gender" value="Male" />
            <InfoRow
              icon={<FaCalendarAlt />}
              label="Date of Birth"
              value="12 Aug 1998"
            />
          </div>
        </div>

        {/* Account Information */}
        <div
          className="
            bg-[rgb(var(--color-surface))]
            border border-[rgb(var(--color-border))]
            rounded-2xl p-6
          "
        >
          <h3 className="font-semibold text-[rgb(var(--color-text))] mb-4">
            Account Information
          </h3>

          <div className="space-y-4">
            <InfoRow
              icon={<FaEnvelope />}
              label="Email"
              value="johndoe@email.com"
            />
            <InfoRow icon={<FaAt />} label="Username" value="johndoe" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfileView;

/* --------------------
   Reusable Row
---------------------*/

interface InfoRowProps {
  icon: React.ReactNode;
  label: string;
  value: string;
}

const InfoRow: React.FC<InfoRowProps> = ({ icon, label, value }) => {
  return (
    <div className="flex items-center gap-4">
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

      <div>
        <p className="text-sm text-[rgb(var(--color-muted))]">{label}</p>
        <p className="font-medium text-[rgb(var(--color-text))]">{value}</p>
      </div>
    </div>
  );
};
