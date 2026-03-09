import React, { useState } from 'react';
import { ApolloClient, InMemoryCache, ApolloProvider, useQuery, gql } from '@apollo/client';
import Map from './components/Map';
import Filters from './components/Filters';

const GET_STATES = gql`{ states { id name } }`;
const GET_CITIES = gql`query($stateId: ID!) { cities(stateId: $stateId) { id name } }`;
const GET_METRICS = gql`query($stateId: ID, $cityId: ID) { metrics(stateId: $stateId, cityId: $cityId, year: 2024) { id lat lng value } }`;

const client = new ApolloClient({
  uri: 'https://geospatial-backend-cs11.onrender.com/graphql',
  cache: new InMemoryCache(),
});

function AppContent() {
  const { loading: sl, error: se, data: sd } = useQuery(GET_STATES);
  const [stateId, setStateId] = useState('');
  const [cityId, setCityId] = useState('');

  const { loading: cl, data: cd } = useQuery(GET_CITIES, {
    variables: { stateId },
    skip: !stateId,
  });

  const { loading: ml, error: me, data: md, refetch } = useQuery(GET_METRICS, {
    variables: { stateId: stateId || undefined, cityId: cityId || undefined },
    skip: !stateId,
  });

  React.useEffect(() => {
    if (stateId || cityId) refetch();
  }, [stateId, cityId, refetch]);

  if (sl || cl || ml) return <div className="loading">Loading data...</div>;
  if (se || me) return <div className="error">Error: {(se || me)?.message}</div>;

  return (
    <div className="app">
      <Filters
        states={sd?.states || []}
        cities={cd?.cities || []}
        selectedState={stateId}
        selectedCity={cityId}
        onStateChange={setStateId}
        onCityChange={setCityId}
      />
      <Map
        metrics={md?.metrics || []}
        selectedState={stateId}
        selectedCity={cityId}
      />
    </div>
  );
}

function App() {
  return (
    <ApolloProvider client={client}>
      <AppContent />
    </ApolloProvider>
  );
}

export default App;
