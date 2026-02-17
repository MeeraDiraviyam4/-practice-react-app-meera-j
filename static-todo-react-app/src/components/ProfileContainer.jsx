import ProfileCard from './ProfileCard';

const profiles = [
  { name: 'Meera', age: 35, bio: 'A software engineer who loves hiking.' },
  { name: 'Diravi', age: 40, bio: 'A designer passionate about photography.' }
];

function ProfileContainer() {
  return (
    <div className="profile-container">
      <h2>User Profiles</h2>
      {profiles.map((profile, index) => (
        <ProfileCard
          key={index}
          name={profile.name}
          age={profile.age}
          bio={profile.bio}
        />
      ))}
    </div>
  );
}

export default ProfileContainer;
