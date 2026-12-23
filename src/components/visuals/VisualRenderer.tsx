import React from 'react';
import type { QuestionVisual } from '../../types';
import {
  LengthCompareVisual,
  LengthUnitsVisual,
  LengthRulerVisual,
  LengthBarsVisual,
  LengthConvertVisual,
} from './LengthVisuals';
import {
  SvgShape3D,
  SvgShape2D,
  Geom3DCountVisual,
  GeomPatternVisual,
  GeomOddOneVisual,
} from './GeometryVisuals';
import {
  PosRowVisual,
  PosSeating3x3Visual,
  PosCabinetVisual,
  PosMedalsVisual,
  PosStoreVisual,
  PosSeatsGridVisual,
  PosLanesVisual,
  PosWinsVisual,
} from './PositionVisuals';
import {
  NumBlocksVisual,
  NumPlaceVisual,
  NumExpandVisual,
  NumCompareVisual,
  NumOrderVisual,
  NumSequenceVisual,
  NumChartSliceVisual,
} from './NumberVisuals';
import { ThaiPicVisual, ThaiWordCardVisual } from './ThaiVisuals';
import {
  SciPlantDiagramVisual,
  SciBodyCardVisual,
  SciHabitatVisual,
  SciSinkTankVisual,
  SciSoundWaveVisual,
  SciRockCardVisual,
  SciSkySceneVisual,
  SciMaterialCardVisual,
} from './ScienceVisuals';

export const VisualRenderer: React.FC<{ visual: QuestionVisual }> = ({ visual }) => {
  const { kind, data } = visual;
  switch (kind) {
    case 'length-compare':
      return <LengthCompareVisual data={data as any} />;
    case 'length-units':
      return <LengthUnitsVisual data={data as any} />;
    case 'length-ruler':
      return <LengthRulerVisual data={data as any} />;
    case 'length-bars':
      return <LengthBarsVisual data={data as any} />;
    case 'length-convert':
      return <LengthConvertVisual data={data as any} />;
    case 'geom-3d':
      return (
        <div className="w-full bg-[#F7F2FF] border-[3px] border-[#D7C6FA] rounded-3xl p-6 flex items-center justify-center">
          <div className="animate-float-slow">
            <SvgShape3D shape={data.shape} color={data.color} size={136} />
          </div>
        </div>
      );
    case 'geom-3d-count':
      return <Geom3DCountVisual data={data as any} />;
    case 'geom-2d':
    case 'geom-2d-sides':
      return (
        <div className="w-full bg-[#F2FDF7] border-[3px] border-[#A7E6BE] rounded-3xl p-6 flex items-center justify-center">
          <SvgShape2D shape={data.shape} color={data.color} size={140} showNumbers={data.showNumbers} />
        </div>
      );
    case 'geom-pattern':
      return <GeomPatternVisual data={data as any} />;
    case 'geom-odd-one':
      return <GeomOddOneVisual data={data as any} />;
    case 'pos-row':
      return <PosRowVisual data={data as any} />;
    case 'pos-seating-3x3':
      return <PosSeating3x3Visual data={data as any} />;
    case 'pos-cabinet':
      return <PosCabinetVisual data={data as any} />;
    case 'pos-medals':
      return <PosMedalsVisual data={data as any} />;
    case 'pos-store':
      return <PosStoreVisual data={data as any} />;
    case 'pos-seats-grid':
      return <PosSeatsGridVisual data={data as any} />;
    case 'pos-lanes':
      return <PosLanesVisual data={data as any} />;
    case 'pos-wins':
      return <PosWinsVisual data={data as any} />;
    case 'num-blocks':
      return <NumBlocksVisual data={data as any} />;
    case 'num-place':
      return <NumPlaceVisual data={data as any} />;
    case 'num-expand':
      return <NumExpandVisual data={data as any} />;
    case 'num-compare':
      return <NumCompareVisual data={data as any} />;
    case 'num-order':
      return <NumOrderVisual data={data as any} />;
    case 'num-sequence':
      return <NumSequenceVisual data={data as any} />;
    case 'num-chart-slice':
      return <NumChartSliceVisual data={data as any} />;
    case 'thai-pic':
      return <ThaiPicVisual data={data as any} />;
    case 'thai-word-card':
      return <ThaiWordCardVisual data={data as any} />;
    case 'sci-plant-diagram':
      return <SciPlantDiagramVisual data={data as any} />;
    case 'sci-body-card':
      return <SciBodyCardVisual data={data as any} />;
    case 'sci-habitat':
      return <SciHabitatVisual data={data as any} />;
    case 'sci-sink-tank':
      return <SciSinkTankVisual data={data as any} />;
    case 'sci-sound-wave':
      return <SciSoundWaveVisual data={data as any} />;
    case 'sci-rock-card':
      return <SciRockCardVisual data={data as any} />;
    case 'sci-sky-scene':
      return <SciSkySceneVisual data={data as any} />;
    case 'sci-material-card':
      return <SciMaterialCardVisual data={data as any} />;
    default:
      return null;
  }
};
