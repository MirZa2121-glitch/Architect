import { Models3D } from "./models3D";
import '../globals.css'

export const Intro = function() {
    return (
        <section className="relative min-h-[420px] overflow-hidden sm:min-h-[500px] md:min-h-145">
            <div className="w-full px-4 mx-auto lg:max-w-7xl">
                <div className="relative z-0">
                    <div>
                        <div className="flex items-center justify-center mx-auto">
                            <h1 className="z-0 whitespace-nowrap text-[clamp(2.35rem,11vw,10.625rem)] tracking-[clamp(0.25rem,1.8vw,1.875rem)] leading-none font-bold">ARCHITECT</h1>
                        </div>
                    </div>
                </div>
            </div>
            <Models3D />
        </section>
    )
}

export const About = function() {
    return (
        <section>
            <div className="w-full px-4 mx-auto lg:max-w-7xl">
                <div>
                    <div>
                        <h1></h1>
                    </div>
                </div>
            </div>
        </section>
    )
}