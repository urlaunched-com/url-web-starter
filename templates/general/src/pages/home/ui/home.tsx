import { Button, E_BUTTON_VARIANT, Icon } from "@/shared/ui";
import { E_Typography_Variant, Typography } from "@/shared/ui/typography";
import { FC } from "react";

const HomeView: FC = () => {
  return (
    <div>
      <Typography variant={E_Typography_Variant.H1} className="font-semibold">
        Heading 1
      </Typography>
      <Typography variant={E_Typography_Variant.H2} className="font-medium">
        Heading 2
      </Typography>
      <Typography variant={E_Typography_Variant.H3} className="font-normal">
        Heading 3
      </Typography>
      <Typography
        variant={E_Typography_Variant.H4}
        className="text-primary-red"
      >
        Heading 4
      </Typography>
      <Typography
        variant={E_Typography_Variant.H5}
        className="text-primary-p500"
      >
        Heading 5
      </Typography>
      <Typography
        variant={E_Typography_Variant.S1}
        className="text-neutral-n950"
      >
        Subheading 1
      </Typography>
      <Typography variant={E_Typography_Variant.S2}>Subheading 2</Typography>
      <Typography variant={E_Typography_Variant.B1}>Body 1</Typography>
      <div className="flex items-center justify-center p-4 w-40  bg-primary-p500">
        <Icon name="play" />
        <Icon name="close" />
        <Icon name="mic" />
        <Icon name="pause" />
        <Icon name="stop" />
        <Icon name="upload" />
      </div>
      <Button
        className="w-37.5 h-13 rounded-xl uppercase"
        variant={E_BUTTON_VARIANT.PRIMARY}
      >
        <Typography variant={E_Typography_Variant.S1}>Start test</Typography>
      </Button>
      <Button
        className="w-37.5 h-13 uppercase"
        variant={E_BUTTON_VARIANT.PRIMARY}
        disabled
      >
        <Typography variant={E_Typography_Variant.S1}>Start test</Typography>
      </Button>
      <Button
        className="w-45.5 h-13 uppercase flex justify-center items-center"
        variant={E_BUTTON_VARIANT.SECONDARY}
      >
        <Icon name="play" svgClass="color-neutral-n950" />
        <Typography variant={E_Typography_Variant.S1}>Start test</Typography>
      </Button>
      <Button
        className="w-45.5 h-13 uppercase flex  justify-center items-center"
        variant={E_BUTTON_VARIANT.SECONDARY}
        disabled
      >
        <Icon name="play" svgClass="fill-primary-red" />
        <Typography variant={E_Typography_Variant.S1}>Start test</Typography>
      </Button>
      <Button
        className="w-45.5 h-13 uppercase flex  justify-center items-center"
        variant={E_BUTTON_VARIANT.SECONDARY}
      >
        <Icon name="play" svgClass="fill-primary-green" />
        <Typography variant={E_Typography_Variant.S1}>Start test</Typography>
      </Button>
    </div>
  );
};

export default HomeView;
