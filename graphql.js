import express from 'express';
import { graphqlHTTP } from 'express-graphql';
import { buildSchema } from 'graphql';

let userdata = [
  {
    id: 1,
    name: "MohanRaja",
    email: "mohan@gmail.com",
    age: 20,
    Role: "Full Stack Developer"
  },
  {
    id: 2,
    name: "Iyyapan",
    email: "iyyapan@gmail.com",
    age: 20,
    Role: "Cloud Engineer"
  }
];

/* -------------------------------------------------
   STEP 3.2: GraphQL Schema (Structure + Operations)
------------------------------------------------- */

const schema = buildSchema(`
  type User {
    id: Int
    name: String
    email: String
    age: Int
    Role: String
  }

  type Query {
    users: [User]
    user(id: Int!): User
  }

  type Mutation {
    registerUser(
      name: String!
      email: String!
      age: Int!
      Role: String!
    ): User

    updateUser(
      id: Int!
      name: String
      email: String
      age: Int
      Role: String
    ): User

    deleteUser(id: Int!): String
  }
`);


const root = {

  users: () => {
    return userdata;
  },

  user: ({ id }) => {
    return userdata.find(user => user.id === id);
  },

 
  registerUser: ({ name, email, age, Role }) => {
    const userExists = userdata.find(user => user.email === email);
    if (userExists) {
      throw new Error("User already exists");
    }

    const newUser = {
      id: userdata.length + 1,
      name,
      email,
      age,
      Role
    };

    userdata.push(newUser);
    return newUser;
  },

  updateUser: ({ id, name, email, age, Role }) => {
    const index = userdata.findIndex(user => user.id === id);
    if (index === -1) {
      throw new Error("User not found");
    }

    userdata[index] = {
      ...userdata[index],
      name,
      email,
      age,
      Role
    };

    return userdata[index];
  },

  deleteUser: ({ id }) => {
    const index = userdata.findIndex(user => user.id === id);
    if (index === -1) {
      throw new Error("User not found");
    }

    userdata.splice(index, 1);
    return "User deleted successfully";
  }
};

const app = express();

app.use(
  '/graphql',
  graphqlHTTP({
    schema: schema,
    rootValue: root,
    graphiql: true 
  })
);

app.listen(3000, () => {
  console.log(" Server running at http://localhost:3000/graphql");
});
