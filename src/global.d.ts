/*declare module '*.module.scss' {
    const classes: { [key: string]: string };
    export default classes;
}*/

declare module '*.scss' {
    interface IClassNames {
        [className: string]: string;
    }
    const classNames: IClassNames;
    export = classNames;
}

/*
declare module '*.scss' {
    const content: Record<string, string>;
    export default content;
}*/
