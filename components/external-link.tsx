import { Link } from 'expo-router';
import { Linking, Platform } from 'react-native';

interface Props {
  href: string;
  children: any;
  style?: any;
}

export function ExternalLink(props: Props) {
  async function abrirLink(event: any) {
    if (Platform.OS !== 'web') {
      event.preventDefault();
      await Linking.openURL(props.href);
    }
  }

  return (
    <Link
      target="_blank"
      href={props.href as any}
      style={props.style}
      onPress={abrirLink}
    >
      {props.children}
    </Link>
  );
}