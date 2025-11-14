
    export type RemoteKeys = 'remote3/Module' | 'remote3/RemoteButton' | 'remote3/NatureCarousel';
    type PackageType<T> = T extends 'remote3/NatureCarousel' ? typeof import('remote3/NatureCarousel') :T extends 'remote3/RemoteButton' ? typeof import('remote3/RemoteButton') :T extends 'remote3/Module' ? typeof import('remote3/Module') :any;