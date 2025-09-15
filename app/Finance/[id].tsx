import { View, Text } from 'react-native';
interface FinanceDetailProps {
  params: {
    id: any;
  };
}

export default function FinanceDetail({ params }: FinanceDetailProps) {
  return (
    <View>
      <Text>Finance ID: {params.id}</Text>
    </View>
  );
}
