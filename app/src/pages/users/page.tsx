export const getServerSideProps = async () => {
  return {
    props: {
      users: [
        { id: 1, name: "Alice" },
        { id: 2, name: "Bob" },
        { id: 3, name: "Charlie" },
      ],
    },
  };
};

const UsersPage: React.FC<{ users: { id: number; name: string }[] }> = ({
  users,
}) => {
  return (
    <div>
      <h1>User List</h1>
      <ul>
        {users.map((user) => (
          <li key={user.id}>{user.name}</li>
        ))}
      </ul>
    </div>
  );
};

export default UsersPage;
