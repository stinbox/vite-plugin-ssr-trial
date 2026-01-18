export const getServerSideProps = async () => {
  return {
    props: {
      message: "Hello from getServerSideProps!",
    },
  };
};

const Page: React.FC<{ message: string }> = ({ message }) => {
  return <div>{message}</div>;
};

export default Page;
