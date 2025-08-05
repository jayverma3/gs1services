import React from 'react';
import { useParams } from 'react-router-dom';
import ServiceDetailsTable from '../../Components/ServiceDetailsTable/ServiceDetailsTable';
import serviceDetails from '../../serviceDetails.json';

// Import all your specific service components
import ServiceBasement from './ServiceBasement';
import ServiceBathroom from './ServiceBathroom';
import ServiceConcrete from './ServiceConcrete';
import ServiceDecks from './ServiceDecks';
import ServiceGutters from './ServiceGutters';
import ServiceInsulation from './ServiceInsulation';
import ServiceKitchen from './ServiceKitchen';
import ServiceRoof from './ServiceRoof';
import ServiceSiding from './ServiceSiding';
import ServiceWindows from './ServiceWindows';

const serviceComponentMap = {
  basement: ServiceBasement,
  bathroom: ServiceBathroom,
  concrete: ServiceConcrete,
  decks: ServiceDecks,
  gutters: ServiceGutters,
  insulation: ServiceInsulation,
  kitchen: ServiceKitchen,
  roof: ServiceRoof,
  siding: ServiceSiding,
  windows: ServiceWindows,
};

const ServicePage = () => {
  const { serviceName } = useParams(); // e.g., "roof", "siding"
  
  // A simple way to derive the key for the serviceDetails JSON
  const serviceKey = serviceName.split('-')[0];

  const ServiceComponent = serviceComponentMap[serviceKey];
  const details = serviceDetails[serviceKey];

  return (
    <div>
      {ServiceComponent ? <ServiceComponent /> : <div>Service not found.</div>}
      {details && <ServiceDetailsTable service={details} />}
    </div>
  );
};

export default ServicePage;
