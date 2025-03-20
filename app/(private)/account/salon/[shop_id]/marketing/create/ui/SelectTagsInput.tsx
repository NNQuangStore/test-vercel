import { Select } from 'antd';
import { customerFilterTag } from '../../services/customerFilterConstant';
import styled from 'styled-components';

type Props = {
  value?: string[];
  onChange?: (value: string[]) => void;
};

const SelectTagsInput = ({ value, onChange }: Props) => {
  return (
    <StyledSelect
      size='large'
      open={false} //
      mode='tags'
      options={customerFilterTag}
      suffixIcon={null}
      value={value}
      onChange={(value) => onChange?.(value as string[])}
      style={{ borderRadius: 0, width: '100%' }}
    />
  );
};

export default SelectTagsInput;

const StyledSelect = styled(Select)`
  .ant-select-selector {
    min-height: 48px !important;
    &.ant-select-selector {
      border-radius: 0;
    }
  }
  
  .ant-select-selection-item-remove {
    color: red !important;
  }
`;
