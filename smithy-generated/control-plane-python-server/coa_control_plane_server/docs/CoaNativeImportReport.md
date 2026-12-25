# CoaNativeImportReport

The committed native graph definitions, with the file's carried loss and advisory findings.

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**imported** | **float** | The number of objects durably imported. | 
**refused** | **List[object]** | Objects refused; empty on successful all-or-nothing imports. | 
**loss** | **List[object]** | The native/governed file loss report; a governed import refuses a nonempty list. | 
**warnings** | [**List[InterchangeReportItem]**](InterchangeReportItem.md) | Existing advisory findings, retaining their per-format paths and reasons. | [optional] 

## Example

```python
from coa_control_plane_server.models.coa_native_import_report import CoaNativeImportReport

# TODO update the JSON string below
json = "{}"
# create an instance of CoaNativeImportReport from a JSON string
coa_native_import_report_instance = CoaNativeImportReport.from_json(json)
# print the JSON string representation of the object
print(CoaNativeImportReport.to_json())

# convert the object into a dict
coa_native_import_report_dict = coa_native_import_report_instance.to_dict()
# create an instance of CoaNativeImportReport from a dict
coa_native_import_report_from_dict = CoaNativeImportReport.from_dict(coa_native_import_report_dict)
```
[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)


