import MainLayout from "./layouts/MainLayout";
import Home from "./pages/Home";

import { FloatingWhatsApp } from "react-floating-whatsapp";
import { Helmet } from "react-helmet";

export default function App() {

  return (

    <>

      <Helmet>

        <title>
          Shyam Boarding House | Girls PG in Girish Park Kolkata
        </title>

        <meta
          name="description"
          content="Safe girls PG in Girish Park Kolkata for students and working women with WiFi, AC rooms and metro connectivity."
        />

        <meta
          name="keywords"
          content="Girls PG in Girish Park, Girls Hostel Kolkata, Ladies PG Kolkata, Working Women PG Kolkata"
        />

      </Helmet>

      <MainLayout>

        <Home />

      </MainLayout>

      <FloatingWhatsApp
        phoneNumber="917980090895"
        accountName="Shyam Boarding House"
        chatMessage="Hello, how can we help you?"
      />

    </>

  );

}