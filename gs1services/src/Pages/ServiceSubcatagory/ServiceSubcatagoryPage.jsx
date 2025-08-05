import React from "react";
import { useParams } from "react-router-dom";
import ServiceSubcatagoryTable from "../../Components/ServiceSubcatagoryTable/ServiceSubcatagoryTable";

const ServiceSubcatagoryPage = () => {
  const { service } = useParams();

  return (
    <div className="page-container">
      <ServiceSubcatagoryTable service={service} />
    </div>
  );
};

export default ServiceSubcatagoryPage;
