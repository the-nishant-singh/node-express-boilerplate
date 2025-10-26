import mqtt from 'mqtt';
import { MQTT_CONFIG } from '../../config';

const connectionOptions = {
    clientId: MQTT_CONFIG.CLIENT_ID,
    port: MQTT_CONFIG.PORT,
};

const mqttSubscriber = async () => {
    const client = mqtt.connect(`mqtt:${MQTT_CONFIG.IP}`, connectionOptions);
    const topics = ['#'];

    client.on('connect', () => {
        console.info('MQTT Connection established.');
        client.subscribe(topics);
    });

    client.on('error', error => {
        console.error(`MQTT Client error >>`, error);
    });

    // client.on('message', async (topic, message) => {
    //   try {
    //     // const messageData = JSON.parse(message);

    //     // do something
    //   } catch (error) {
    //     console.error('Error processing message >>', error);
    //   }
    // });
};

export default mqttSubscriber;
