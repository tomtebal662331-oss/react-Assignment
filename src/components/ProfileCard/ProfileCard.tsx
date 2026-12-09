import './ProfileCard.css';

interface ProfileCardProps {
  name: string;
  role: string;
}

function ProfileCard({ name, role }: ProfileCardProps) {
  return (
    <div className="profile-card">
      <h2 className="profile-card__name">{name}</h2>
      <p className="profile-card__role">{role}</p>
    </div>
  );
}

export default ProfileCard;
