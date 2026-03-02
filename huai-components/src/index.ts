// import Calendar from './Calendar/index';
// import Watermark from './Watermark/index';
// import { ConfigProvider } from './Message/ConfigProvider';
// import { useMessage } from './Message/useMessage';
// import { CalendarProps } from './Calendar/index';
// import { WatermarkProps } from './Watermark/index';
// import { Position, MessageRef } from './Message/index';
import Calendar, { CalendarProps } from './Calendar';
import Watermark, { WatermarkProps } from './Watermark';
import { MessageProps, Position, MessageRef} from './Message';
import { useMessage } from './Message/useMessage';
import { ConfigProvider } from './Message/ConfigProvider';

export {
    Calendar,Watermark,ConfigProvider,useMessage
}
export type{
    CalendarProps,WatermarkProps,Position,MessageRef
}