import { useMemo, useState } from 'react';

import type {
  DashboardRendererProps,
} from '../types/dashboard.types';

function buildInitialData(
  schema: any,
): any {
  if (!schema) {
    return null;
  }

  if (
    schema.type === 'object'
  ) {
    const result: Record<
      string,
      any
    > = {};

    Object.entries(
      schema.properties ?? {},
    ).forEach(
      ([key, value]) => {
        result[key] =
          buildInitialData(
            value,
          );
      },
    );

    return result;
  }

  if (schema.enum?.length) {
    return schema.enum[0];
  }

  if (
    schema.type === 'number' ||
    schema.type === 'integer'
  ) {
    return (
      schema.minimum ?? 0
    );
  }

  return '';
}

function setByPath(
  obj: any,
  path: string,
  value: any,
) {
  const clone =
    structuredClone(obj);

  const parts =
    path.split('.');

  let current = clone;

  while (
    parts.length > 1
  ) {
    const key =
      parts.shift()!;

    if (
      !current[key]
    ) {
      current[key] = {};
    }

    current =
      current[key];
  }

  current[
    parts[0]
  ] = value;

  return clone;
}

function getByPath(
  obj: any,
  path: string,
) {
  return path
    .split('.')
    .reduce(
      (
        current,
        key,
      ) =>
        current?.[key],
      obj,
    );
}

export function CommandFormRenderer({
  item,
  schema,
  onCommand,
  disabled,
}: DashboardRendererProps) {
  const commandSchema =
    schema?.commands?.[
      item.command ?? ''
    ]?.payload;

  const initialData =
    useMemo(
      () =>
        buildInitialData(
          commandSchema,
        ),
      [commandSchema],
    );

  const [
    formData,
    setFormData,
  ] = useState(
    initialData,
  );

  const fields =
    useMemo(() => {
      if (
        !commandSchema?.properties
      ) {
        return [];
      }

      return Object.entries(
        commandSchema.properties,
      );
    }, [commandSchema]);

  const updateField = (
    path: string,
    value: any,
  ) => {
    setFormData(
      (prev: any) =>
        setByPath(
          prev,
          path,
          value,
        ),
    );
  };

  const renderField = (
    name: string,
    field: any,
    path = name,
  ): React.ReactNode => {
    if (
      field.enum
    ) {
      return (
        <div
          key={path}
        >
          <label>
            {name}
          </label>

          <select
            disabled={
              disabled
            }
            value={
              getByPath(
                formData,
                path,
              ) ?? ''
            }
            onChange={(
              e,
            ) =>
              updateField(
                path,
                e.target.value,
              )
            }
          >
            {field.enum.map(
              (
                value: string,
              ) => (
                <option
                  key={
                    value
                  }
                  value={
                    value
                  }
                >
                  {value}
                </option>
              ),
            )}
          </select>
        </div>
      );
    }

    if (
      field.type ===
        'number' ||
      field.type ===
        'integer'
    ) {
      return (
        <div
          key={path}
        >
          <label>
            {name}
          </label>

          <input
            type="number"
            disabled={
              disabled
            }
            min={
              field.minimum
            }
            max={
              field.maximum
            }
            value={
              getByPath(
                formData,
                path,
              ) ?? ''
            }
            onChange={(
              e,
            ) =>
              updateField(
                path,
                field.type ===
                  'integer'
                  ? parseInt(
                      e
                        .target
                        .value,
                      10,
                    )
                  : Number(
                      e
                        .target
                        .value,
                    ),
              )
            }
          />
        </div>
      );
    }

    if (
      field.type ===
      'object'
    ) {
      return (
        <fieldset
          key={path}
          style={{
            padding:
              '12px',
          }}
        >
          <legend>
            {name}
          </legend>

          {Object.entries(
            field.properties ??
              {},
          ).map(
            ([
              childName,
              child,
            ]) =>
              renderField(
                childName,
                child,
                `${path}.${childName}`,
              ),
          )}
        </fieldset>
      );
    }

    return null;
  };

  const handleSubmit =
    () => {
      if (
        !onCommand ||
        !item.command
      ) {
        return;
      }

      onCommand(
        item.command,
        formData,
      );
    };

  return (
    <div>
      <strong>
        {item.title ??
          item.id}
      </strong>

      <div
        style={{
          marginTop:
            '12px',
          display:
            'flex',
          flexDirection:
            'column',
          gap: '12px',
        }}
      >
        {fields.map(
          ([
            name,
            field,
          ]) =>
            renderField(
              name,
              field,
            ),
        )}

        <button
          type="button"
          disabled={
            disabled
          }
          onClick={
            handleSubmit
          }
        >
          Apply
        </button>
      </div>
    </div>
  );
}