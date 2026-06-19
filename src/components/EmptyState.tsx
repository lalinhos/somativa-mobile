import React from 'react';
import { View } from 'react-native';
import { Heading, Text } from '@gluestack-ui/themed';

const EmptyState: React.FC = () => {
  return (
    <View className="flex-1 items-center justify-center mt-10 mb-10 px-6">
      <Heading size="lg" color="$textLight700" mb="$2">
        Nenhuma tarefa por aqui
      </Heading>
      <Text color="$textLight500" textAlign="center">
        Toque em "Nova Tarefa" para adicionar a sua primeira tarefa.
      </Text>
    </View>
  );
};

export default EmptyState;
