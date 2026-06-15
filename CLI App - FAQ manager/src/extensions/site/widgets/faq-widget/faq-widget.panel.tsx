import React, { type FC, useState, useEffect, useCallback } from 'react';
import { widget } from '@wix/editor';
import {
  SidePanel,
  WixDesignSystemProvider,
  FormField,
  Dropdown,
  Box,
  Loader,
  Button,
  Text,
} from '@wix/design-system';
import '@wix/design-system/styles.global.css';
import { httpClient } from '@wix/essentials';

const BASE_URL = new URL(import.meta.url).origin;

interface FaqSet {
  _id: string;
  name: string;
}

const Panel: FC = () => {
  const [sets, setSets] = useState<FaqSet[]>([]);
  const [savedSetId, setSavedSetId] = useState<string | undefined>(undefined);
  const [pendingSetId, setPendingSetId] = useState<string | undefined>(undefined);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    widget
      .getProp('faq-set-id')
      .then((val) => {
        const id = val || undefined;
        setSavedSetId(id);
        setPendingSetId(id);
      })
      .catch((err) => console.error('Failed to fetch faq-set-id:', err));
  }, []);

  useEffect(() => {
    const fetchSets = async () => {
      setLoading(true);
      try {
        const res = await httpClient.fetchWithAuth(`${BASE_URL}/api/faq-sets`);
        const data = await res.json();
        setSets((data.sets ?? []) as FaqSet[]);
      } catch (err) {
        console.error('Failed to fetch FAQ sets:', err);
        setSets([]);
      } finally {
        setLoading(false);
      }
    };
    fetchSets();
  }, []);

  const handleSelect = useCallback((option: { id: string | number }) => {
    setPendingSetId(String(option.id));
  }, []);

  const handleClear = useCallback(() => {
    setPendingSetId(undefined);
  }, []);

  const handleSave = useCallback(async () => {
    setSaving(true);
    try {
      await widget.setProp('faq-set-id', pendingSetId ?? '');
      setSavedSetId(pendingSetId);
    } catch (err) {
      console.error('Failed to save faq-set-id:', err);
    } finally {
      setSaving(false);
    }
  }, [pendingSetId]);

  const hasChanges = pendingSetId !== savedSetId;

  const dropdownOptions = sets.map((s) => ({
    id: s._id,
    value: s.name,
  }));

  return (
    <WixDesignSystemProvider>
      <SidePanel width="300" height="100vh">
        <SidePanel.Header title="FAQ Widget Settings" />
        <SidePanel.Content noPadding stretchVertically>
          <Box padding="SP4" direction="vertical" gap="SP4">
            <SidePanel.Field>
              <FormField label="FAQ Set" required>
                {loading ? (
                  <Loader size="small" />
                ) : (
                  <Dropdown
                    placeholder="Select an FAQ set"
                    options={dropdownOptions}
                    selectedId={pendingSetId}
                    onSelect={handleSelect}
                    clearButton
                    onClear={handleClear}
                  />
                )}
              </FormField>
            </SidePanel.Field>
          </Box>
        </SidePanel.Content>
        <SidePanel.Footer>
          <Box direction="vertical" gap="SP2">
            <Button
              size="medium"
              onClick={handleSave}
              disabled={!hasChanges || saving}
            >
              {saving ? 'Saving...' : 'Save'}
            </Button>
            {savedSetId && (
              <Text size="tiny" secondary>
                Current: {sets.find((s) => s._id === savedSetId)?.name ?? savedSetId}
              </Text>
            )}
          </Box>
        </SidePanel.Footer>
      </SidePanel>
    </WixDesignSystemProvider>
  );
};

export default Panel;
