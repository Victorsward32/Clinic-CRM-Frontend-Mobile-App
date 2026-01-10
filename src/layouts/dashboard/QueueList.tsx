import { View } from "react-native"
import UserList from "../../components/userList/UserList"

type Props = {
  data: Array<{
    id: string
    title: string
    subtitle: string
  }>
}

const QueueList = ({ data }: Props) => {
  return (
    <View>
      {data.map(item => (
        <UserList
          key={item.id}
          title={item.title}
          subtitle={item.subtitle}
          image=""
        />
      ))}
    </View>
  )
}

export default QueueList
